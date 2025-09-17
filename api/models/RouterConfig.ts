/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Network } from './Network';
export type RouterConfig = {
    setupComplete?: boolean | null;
    disableSetWifiConfigFromController?: boolean | null;
    applySetupComplete?: boolean | null;
    applyChannel2ghz?: boolean | null;
    applyChannel5ghz?: boolean | null;
    applyBypassMode?: boolean | null;
    applyDfsEnabled?: boolean | null;
    applyHtBandwidth2ghz?: boolean | null;
    applyHtBandwidth5ghz?: boolean | null;
    applyVhtBandwidth?: boolean | null;
    applyDisableMeshOnboarding?: boolean | null;
    applyOutdoorMode?: boolean | null;
    applyDisable2ghz?: boolean | null;
    applyDisable5ghz?: boolean | null;
    applyDisable5ghzHigh?: boolean | null;
    applyPinCountryCode?: boolean | null;
    applyDisablePendingUpdateReboot?: boolean | null;
    applyDisableSetWifiConfigFromController?: boolean | null;
    applyDisableWirelessMeshOnboarding?: boolean | null;
    applyAssetClass?: boolean | null;
    networks?: Array<Network> | null;
    applyNetworks?: boolean | null;
    applyHttpServer?: boolean | null;
    applyOnlyOverflightCountries?: boolean | null;
    applyUnbridgedEthPorts?: boolean | null;
};

