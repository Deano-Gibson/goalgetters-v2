import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AuthModule } from "./auth/auth.module.js";
import { EventsController } from "./events/events.controller.js";
import { InvitesController } from "./invites/invites.controller.js";
import { MatchEventsController } from "./match-events/match-events.controller.js";
import { RosterController } from "./roster/roster.controller.js";
import { StatsController } from "./stats/stats.controller.js";
import { SyncController } from "./sync/sync.controller.js";
import { TeamsController } from "./teams/teams.controller.js";

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), AuthModule],
  controllers: [
    TeamsController,
    InvitesController,
    RosterController,
    EventsController,
    MatchEventsController,
    StatsController,
    SyncController
  ]
})
export class AppModule {}
