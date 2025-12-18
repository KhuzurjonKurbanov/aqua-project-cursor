// Shared API Client Instance
import {
  Configuration,
  IndicatorMethodologyControllerApi,
  IndicatorMethodologyTestControllerApi,
  IndicatorMethodologyTestProjectionControllerApi,
  SampleControllerApi,
  SampleProjectionControllerApi,
  LaboratoryConditionProjectionControllerApi,
  InventoryItemControllerApi,
  InventoryItemProjectionControllerApi,
  LaboratoryConditionControllerApi,
  EquipmentControllerApi,
} from './openapi';
import * as Setting from '@/casdoor-settings';

const Authorization = `Bearer ${Setting.getToken()}`;
const config = new Configuration({
  headers: { Authorization },
});

export const sampleApi = new SampleControllerApi(config);
export const sampleProjectionApi = new SampleProjectionControllerApi(config);
export const indicatorMethodologyTestProjectionApi =
  new IndicatorMethodologyTestProjectionControllerApi(config);
export const indicatorMethodologyApi = new IndicatorMethodologyControllerApi(
  config
);
export const indicatorMethodlogyTestApi =
  new IndicatorMethodologyTestControllerApi(config);
export const laboratoryConditionProjectionControllerApi =
  new LaboratoryConditionProjectionControllerApi(config);
export const laboratoryConditionControllerApi =
  new LaboratoryConditionControllerApi(config);
export const inventoryItemApi = new InventoryItemControllerApi(config);
export const inventoryItemProjectionApi =
  new InventoryItemProjectionControllerApi(config);
export const equipmentApi = new EquipmentControllerApi(config);

