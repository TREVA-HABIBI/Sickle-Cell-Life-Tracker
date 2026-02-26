"use client"

import { useState } from "react"
import { useAppContext } from "@/lib/app-context"
import { User, Calendar, Send } from "lucide-react"

export function CommunityStories() {
  const { communityStories, addCommunityStory } = useAppContext()
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [story, setStory] = useState("")
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !story.trim()) return
    addCommunityStory({ name: name.trim(), age: age.trim(), story: story.trim() })
    setName("")
    setAge("")
    setStory("")
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Submit Form */}
      <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-foreground mb-4">Share Your Story</h2>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
          Your experience can help others. Share your story anonymously to inspire and educate the community.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Name (or initials)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Sarah M."
                className="w-full border border-input bg-card text-foreground rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-ring focus:border-ring outline-none placeholder:text-muted-foreground"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Age (optional)
              </label>
              <input
                type="text"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="e.g., 28"
                className="w-full border border-input bg-card text-foreground rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-ring focus:border-ring outline-none placeholder:text-muted-foreground"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Your Story
            </label>
            <textarea
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="Share your experience with sickle cell screening, testing, or living with sickle cell..."
              rows={4}
              className="w-full border border-input bg-card text-foreground rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-ring focus:border-ring outline-none resize-none placeholder:text-muted-foreground"
              required
            />
          </div>
          <button
            type="submit"
            className="self-start inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <Send className="w-4 h-4" />
            Share Story
          </button>
          {submitted && (
            <p className="text-sm text-[#10B981] font-medium">
              Thank you for sharing your story! It has been added to the community board.
            </p>
          )}
        </form>
      </div>

      {/* Stories List */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-foreground">Stories from the Community</h2>
        {communityStories.map((s) => (
          <div key={s.id} className="bg-card rounded-xl border border-border p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">
                  {s.name}{s.age ? `, ${s.age}` : ""}
                </p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  {s.date}
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.story}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
