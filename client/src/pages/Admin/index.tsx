import { ChartColumn } from "lucide-react";

import {
  AdminLoadError,
  AdminPageHeader,
  EmptyState,
  Skeleton,
  SkeletonGroup,
  Tag,
} from "@/components/ui";
import { useAdminOverview } from "@/hooks";
import {
  ActivityList,
  BarChart,
  ChartCard,
  LineChart,
  StatCard,
} from "./components";

const Admin = () => {
  const { overview, isLoading, isError, retry } = useAdminOverview();

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title="Overview"
        description="How people are using the visualizer."
      >
        <Tag family="oat">Last 30 days</Tag>
      </AdminPageHeader>
      {isLoading ? (
        <SkeletonGroup label="Loading overview" className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            {[0, 1, 2, 3].map((index) => (
              <Skeleton key={index} rounded="lg" className="h-[150px]" />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[0, 1].map((index) => (
              <Skeleton key={index} rounded="lg" className="h-[300px]" />
            ))}
          </div>
          <Skeleton rounded="lg" className="h-[360px]" />
        </SkeletonGroup>
      ) : isError || !overview ? (
        <AdminLoadError title="We couldn’t load the overview" onRetry={retry} />
      ) : overview.activity.length === 0 ? (
        <EmptyState
          icon={ChartColumn}
          family="sky"
          title="No activity yet"
          description="Numbers and charts will appear here once people start uploading photos and saving designs."
        />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            {overview.stats.map((stat) => (
              <StatCard key={stat.id} stat={stat} />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <ChartCard
              title="Designs saved"
              subtitle="Per day, last 30 days"
              yLabels={overview.dailySaves.yLabels}
              xLabels={overview.dailySaves.xLabels}
            >
              <LineChart
                data={overview.dailySaves}
                label="Designs saved per day, last 30 days"
              />
            </ChartCard>
            <ChartCard
              title="Images uploaded"
              subtitle="Per week, last 10 weeks"
              yLabels={overview.weeklyUploads.yLabels}
              xLabels={overview.weeklyUploads.xLabels}
            >
              <BarChart
                data={overview.weeklyUploads}
                label="Images uploaded per week, last 10 weeks"
              />
            </ChartCard>
          </div>
          <ActivityList activity={overview.activity} />
        </>
      )}
    </div>
  );
};

export default Admin;
