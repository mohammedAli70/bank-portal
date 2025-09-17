/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { RouterDto } from './RouterDto';
export type UserTerminalDto = {
    locationNickname?: string | null;
    locationFormattedAddress?: string | null;
    userTerminalId?: string | null;
    serialNumber?: string | null;
    dishSerialNumber?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    active?: boolean | null;
    configId?: any;
    nickname?: string | null;
    lastConnected?: string | null;
    lastDisconnected?: string | null;
    routers?: Array<RouterDto | null> | null;
    isOffline?: boolean | null;
};

