import { CommunityStories } from "@/components/community-stories"

export default function CommunityPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          Community Stories
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Real experiences from people across Uganda. Your story matters and can help others make informed decisions about their health.
        </p>
      </div>
      <CommunityStories />
    </div>
  )
}
