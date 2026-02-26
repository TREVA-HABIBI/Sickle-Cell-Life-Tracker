"use client"

import { useState } from "react"
import { Lock, MessageCircle, Loader2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

type Message = {
  sender: 'doctor' | 'user'
  text: string
}

export function CounselingSection() {
  const [isPaid, setIsPaid] = useState(false)
  const [loading, setLoading] = useState(false)
  const [phone, setPhone] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const messages: Message[] = [
    {
      sender: 'doctor',
      text: 'Hello! I\'m Dr. Smith, a genetic counselor. How can I help you with your sickle cell results today?'
    }
  ]

  const handlePay = () => {
    setLoading(true)
    // Simulate payment processing
    setTimeout(() => {
      setIsPaid(true)
      setLoading(false)
      setIsModalOpen(false)
      setPhone('')
    }, 2000)
  }

  if (!isPaid) {
    return (
      <>
        <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
          <div className="text-center">
            <Lock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold text-foreground mb-2">Genetic Counseling</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Get personalized advice from a genetic counselor about your sickle cell results.
            </p>
            <Button onClick={() => setIsModalOpen(true)}>Unlock Counseling</Button>
          </div>
        </div>

        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Unlock Counseling Session</DialogTitle>
              <DialogDescription>
                Enter your phone number to pay UGX 20,000 for a counseling session.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                type="tel"
                placeholder="Enter phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <DialogFooter>
                <Button
                  onClick={handlePay}
                  disabled={!phone || loading}
                  className="w-full"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                  {loading ? 'Processing Payment...' : 'Pay Now'}
                </Button>
              </DialogFooter>
            </div>
          </DialogContent>
        </Dialog>
      </>
    )
  }

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <MessageCircle className="w-5 h-5 text-primary" />
        <h3 className="font-semibold text-foreground">Genetic Counseling Chat</h3>
      </div>
      <div className="space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.sender === 'doctor' ? 'justify-start' : 'justify-end'}`}>
            <div className={`max-w-xs p-3 rounded-lg text-sm ${
              msg.sender === 'doctor'
                ? 'bg-secondary text-secondary-foreground'
                : 'bg-primary text-primary-foreground'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
