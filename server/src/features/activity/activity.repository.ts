import type { ActivityKind } from "@shared";
import { mongo, Types } from "mongoose";

import type { User } from "../users/user.type.js";
import { ActivityModel } from "./activity.model.js";
import { SessionModel } from "./session.model.js";

const SESSION_GAP_MS = 30 * 60 * 1000;
const DUPLICATE_KEY = 11000;

export const insertActivity = (
  kind: ActivityKind,
  userId: string,
  subject: string,
) => ActivityModel.create({ kind, user: new Types.ObjectId(userId), subject });

export const countActivity = (kind: ActivityKind, from: Date, to: Date) =>
  ActivityModel.countDocuments({
    kind,
    createdAt: { $gte: from, $lt: to },
  }).exec();

// Days (UTC, like "2026-12-28") with at least one event.
export const countActivityByDay = (kind: ActivityKind, from: Date) =>
  ActivityModel.aggregate<{ _id: string; count: number }>([
    { $match: { kind, createdAt: { $gte: from } } },
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
        count: { $sum: 1 },
      },
    },
  ]).exec();

// Newest first. The user is null when the account is gone.
export const findLatestActivity = (limit: number) =>
  ActivityModel.find()
    .sort({ createdAt: -1 })
    .limit(limit)
    .populate<{ user: Pick<User, "name"> | null }>("user", "name")
    .exec();

// A session belongs to the period it was last seen in.
export const getSessionTotals = async (from: Date, to: Date) => {
  const [totals] = await SessionModel.aggregate<{
    users: number;
    sessions: number;
    milliseconds: number;
  }>([
    { $match: { lastSeenAt: { $gte: from, $lt: to } } },
    {
      $group: {
        _id: "$user",
        sessions: { $sum: 1 },
        milliseconds: { $sum: { $subtract: ["$lastSeenAt", "$startedAt"] } },
      },
    },
    {
      $group: {
        _id: null,
        users: { $sum: 1 },
        sessions: { $sum: "$sessions" },
        milliseconds: { $sum: "$milliseconds" },
      },
    },
  ]).exec();
  return totals ?? { users: 0, sessions: 0, milliseconds: 0 };
};

// Moves the open session's last-seen time, or starts a new session.
export const touchSession = async (userId: string) => {
  const now = Date.now();
  // Same id for requests sent together, so only one can start a session.
  // A later session is over 30 minutes away, so it always gets another id.
  const id = `${userId}:${Math.floor(now / SESSION_GAP_MS)}`;
  try {
    await SessionModel.updateOne(
      {
        user: new Types.ObjectId(userId),
        lastSeenAt: { $gte: new Date(now - SESSION_GAP_MS) },
      },
      {
        $set: { lastSeenAt: new Date(now) },
        $setOnInsert: { _id: id, startedAt: new Date(now) },
      },
      { upsert: true },
    ).exec();
  } catch (error) {
    // Another request just started this session.
    if (error instanceof mongo.MongoServerError && error.code === DUPLICATE_KEY)
      return;
    throw error;
  }
};
