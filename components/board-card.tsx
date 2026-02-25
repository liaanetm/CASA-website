import { User } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { BoardMember } from "@/data/board"

export function BoardCard({ member }: { member: BoardMember }) {
  return (
    <Card className="text-center transition-shadow hover:shadow-md">
      <CardContent className="flex flex-col items-center gap-3 pt-6">
        <div className="flex size-20 items-center justify-center rounded-full bg-secondary">
          <User className="size-8 text-muted-foreground" />
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="font-semibold text-foreground">{member.name}</h3>
          <p className="text-sm font-medium text-accent">{member.role}</p>
          <p className="text-xs text-muted-foreground">
            {member.major} &middot; {member.year}
          </p>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
      </CardContent>
    </Card>
  )
}
