import type { ActivityKind, Overview, OverviewPoint } from "@shared";

import {
  countActivity,
  countActivityByDay,
  findLatestActivity,
  getSessionTotals,
  insertActivity,
  touchSession,
} from "./activity.repository.js";

const DAY_MS = 24 * 60 * 60 * 1000;
const PERIOD_DAYS = 30;
const CHART_WEEKS = 10;
const LATEST_ACTIVITY = 6;

// Neither fails the request: at worst a number in the admin Overview is low.
export const recordActivity = async (
  kind: ActivityKind,
  userId: string,
  subject = "",
) => {
  try {
    await insertActivity(kind, userId, subject);
  } catch (error) {
    console.error(error);
  }
};

export const trackSession = async (userId: string) => {
  try {
    await touchSession(userId);
  } catch (error) {
    console.error(error);
  }
};

// All days are UTC days, and today is the last one.
export const getPeriods = (now: Date) => {
  const today = Math.floor(now.getTime() / DAY_MS) * DAY_MS;
  const start = today - (PERIOD_DAYS - 1) * DAY_MS;
  return {
    start: new Date(start),
    // Up to the same time of day, so an unfinished today is compared fairly.
    previousStart: new Date(start - PERIOD_DAYS * DAY_MS),
    previousEnd: new Date(now.getTime() - PERIOD_DAYS * DAY_MS),
    chartStart: new Date(today - (CHART_WEEKS * 7 - 1) * DAY_MS),
  };
};

// Adds up `daysPerPoint` days per point. Days without events count as 0.
export const toPoints = (
  days: { _id: string; count: number }[],
  start: Date,
  length: number,
  daysPerPoint: number,
): OverviewPoint[] => {
  const countByDay = new Map(days.map(({ _id, count }) => [_id, count]));
  const getDay = (index: number) =>
    new Date(start.getTime() + index * DAY_MS).toISOString().slice(0, 10);
  return Array.from({ length }, (_, point) => {
    const first = point * daysPerPoint;
    let count = 0;
    for (let day = first; day < first + daysPerPoint; day += 1)
      count += countByDay.get(getDay(day)) ?? 0;
    return { date: getDay(first), count };
  });
};

const getAverageSeconds = ({
  sessions,
  milliseconds,
}: {
  sessions: number;
  milliseconds: number;
}) => (sessions ? milliseconds / sessions / 1000 : 0);

export const getOverview = async (): Promise<Overview> => {
  const now = new Date();
  const { start, previousStart, previousEnd, chartStart } = getPeriods(now);
  const [
    uploads,
    previousUploads,
    saves,
    previousSaves,
    sessions,
    previousSessions,
    saveDays,
    uploadDays,
    latest,
  ] = await Promise.all([
    countActivity("upload", start, now),
    countActivity("upload", previousStart, previousEnd),
    countActivity("save", start, now),
    countActivity("save", previousStart, previousEnd),
    getSessionTotals(start, now),
    getSessionTotals(previousStart, previousEnd),
    countActivityByDay("save", start),
    countActivityByDay("upload", chartStart),
    findLatestActivity(LATEST_ACTIVITY),
  ]);
  return {
    uploads: { current: uploads, previous: previousUploads },
    saves: { current: saves, previous: previousSaves },
    activeUsers: { current: sessions.users, previous: previousSessions.users },
    sessionSeconds: {
      current: getAverageSeconds(sessions),
      previous: getAverageSeconds(previousSessions),
    },
    dailySaves: toPoints(saveDays, start, PERIOD_DAYS, 1),
    weeklyUploads: toPoints(uploadDays, chartStart, CHART_WEEKS, 7),
    activity: latest.map(({ id, kind, user, subject, createdAt }) => ({
      id,
      kind,
      userName: user?.name ?? null,
      subject,
      createdAt: createdAt.toISOString(),
    })),
  };
};
