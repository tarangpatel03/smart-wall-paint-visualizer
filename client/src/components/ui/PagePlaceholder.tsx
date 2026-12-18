export interface PagePlaceholderProps {
  title: string
}

export const PagePlaceholder = ({ title }: PagePlaceholderProps) => (
  <div className="page-container py-16">
    <h1 className="font-display text-h2">{title}</h1>
  </div>
)
