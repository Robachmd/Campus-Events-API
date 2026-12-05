import { Module } from "@nestjs/common";

import { LocalStorageService } from "./local-storage.service.js";
import { STORAGE } from "./constants/storage.constants.js";

@Module({
  providers: [
    {
      provide: STORAGE,
      useClass: LocalStorageService,
    },
  ],
  exports: [STORAGE],
})
export class StorageModule {}