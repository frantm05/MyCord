import { Controller, Get } from "@nestjs/common";
import { qualityConstraints } from "@mycord/shared";

@Controller("voice")
export class VoiceController {
  @Get("quality-profiles")
  getQualityProfiles() {
    return {
      profiles: qualityConstraints,
      notes: {
        auto: "Adaptive profile for mixed connections.",
        high: "1080p target for webcams on stable links.",
        source: "Prioritized for screen share and local-network calls; high bandwidth use."
      }
    };
  }
}
