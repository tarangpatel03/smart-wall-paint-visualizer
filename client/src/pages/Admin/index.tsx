import { AdminPageHeader } from '@/components/ui/AdminPageHeader'
import { Tag } from '@/components/ui/Tag'
import { useAdminOverview } from '@/hooks/useAdminOverview'
import { ActivityList } from '@/pages/Admin/components/ActivityList'
import { BarChart } from '@/pages/Admin/components/BarChart'
import { ChartCard } from '@/pages/Admin/components/ChartCard'
import { LineChart } from '@/pages/Admin/components/LineChart'
import { OverviewSkeleton } from '@/pages/Admin/components/OverviewSkeleton'
import { StatCard } from '@/pages/Admin/components/StatCard'

const Admin = () => {
  const { overview, isLoading } = useAdminOverview()

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader title="Overview" description="How people are using the visualizer.">
        <Tag family="oat">Last 30 days</Tag>
      </AdminPageHeader>
      {isLoading || !overview ? (
        <OverviewSkeleton />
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
              <LineChart data={overview.dailySaves} label="Designs saved per day, last 30 days" />
            </ChartCard>
            <ChartCard
              title="Images uploaded"
              subtitle="Per week, last 10 weeks"
              yLabels={overview.weeklyUploads.yLabels}
              xLabels={overview.weeklyUploads.xLabels}
            >
              <BarChart data={overview.weeklyUploads} label="Images uploaded per week, last 10 weeks" />
            </ChartCard>
          </div>
          <ActivityList activity={overview.activity} />
        </>
      )}
    </div>
  )
}

export default Admin
