// 离线军械分片库（public/arsenal/units/<unitId>.json）的数据契约与前端解析后的统一结构。

export interface RawUnit {
  id: number;
  name: string;
  cost: number;
  countryId: number;
  typeId: number;
  categoryId: number;
  roleId: number;
  isDlc?: boolean;
  stealth?: number;
  seats?: number;
  weight?: number;
}

export interface RawSlot {
  id: number;
  unit_id: number;
  name: string;
  ui_name: string;
  type_id: number;
  order: number;
  default_option_id: number | null;
  zh: string;
  en: string;
}

export interface RawOption {
  id: number;
  slot_id: number;
  name: string;
  ui_name: string;
  order: number;
  cost: number;
  is_default: boolean;
  overrides?: Record<string, number | null | undefined>;
  zh: string;
  en: string;
}

export interface RawArmor {
  Id: number;
  Name: string;
  ArmorValue: number;
  MaxHealthPoints: number;
  HeatArmorFront: number;
  HeatArmorRear: number;
  HeatArmorSides: number;
  HeatArmorTop: number;
  KinArmorFront: number;
  KinArmorRear: number;
  KinArmorSides: number;
  KinArmorTop: number;
  IsDefault?: boolean;
}

export interface RawMobility {
  Id: number;
  Name: string;
  Weight: number;
  TurnRate: number;
  Acceleration: number;
  MaxCrossCountrySpeed: number;
  MaxSpeedRoad: number;
  MaxSpeedReverse: number;
  IsAmphibious: boolean;
  IsAirDroppable: boolean;
  HeavyLiftWeight: number;
  MaxSpeedWater: number;
  Agility?: number;
  ClimbRate?: number;
  CruiseSpeed?: number;
  AfterburnerSpeed?: number;
}

export interface RawSensor {
  Id: number;
  Name: string;
  IsDefault?: boolean;
  OpticsGround: number;
  OpticsHighAltitude: number;
  OpticsLowAltitude: number;
}

export interface RawTurret {
  Id: number;
  Name: string;
  FullRotation: boolean;
  HorizontalRotationSpeed: number;
  LeftHorizontalAngle: number;
  RightHorizontalAngle: number;
  IsDynamicTurret: boolean;
  ParentTurretId: number | null;
  IsDefault: boolean;
}

export interface RawTurretUnit {
  Id: number;
  UnitId: number;
  TurretId: number;
  Order: number;
}

export interface RawTurretWeapon {
  Id: number;
  TurretId: number;
  WeaponId: number;
  Order: number;
  WeaponChannel?: number;
  WeaponPriority?: number;
}

export interface RawWeapon {
  Id: number;
  Name: string;
  HUDName: string;
  MagazineSize: number;
  ShotsPerBurstMin: number;
  ShotsPerBurstMax: number;
  TimeBetweenShotsInBurst: number;
  TimeBetweenBurstsMin: number;
  TimeBetweenBurstsMax: number;
  MagazineReloadTimeMin: number;
  MagazineReloadTimeMax: number;
  AimTimeMin: number;
  AimTimeMax: number;
  CanShootOnTheMove: boolean;
  StabilizerQuality?: number;
  IsRadarDependent: boolean;
  CanBeMerged?: boolean;
  Type: number;
  Icon?: string | null;
}

export interface RawWeaponAmmo {
  Id: number;
  WeaponId: number;
  AmmunitionId: number;
  UnitId: number;
  Order: number;
  Quantity: number;
}

export interface RawAmmo {
  Id: number;
  Name: string;
  HUDName: string;
  Damage: number;
  PenetrationAtMinRange: number;
  PenetrationAtGroundRange: number;
  GroundRange: number;
  LowAltRange: number;
  HighAltRange: number;
  MinimalRange: number;
  SupplyCost: number;
  LaserGuided: boolean;
  TopArmorAttack: boolean;
  MuzzleVelocity: number;
  ArmorTargeted: number;
  DispersionHorizontalRadius: number;
  DispersionVerticalRadius: number;
  TargetType: number;
  Seeker: number;
  TrajectoryType: number;
  HealthAOERadius: number;
  MainEngineIgnitionDelay?: number;
  Acceleration?: number;
  MaxSpeed: number;
  BurnTime?: number;
  CanBeIntercepted: boolean;
  Icon?: string | null;
}

export interface RawAbility {
  Id: number;
  Name: string;
  ECMAccuracyMultiplier: number;
  IsRadar: boolean;
  RadarLowAltOpticsModifier: number;
  RadarHighAltOpticsModifier: number;
  RadarLowAltWeaponRangeModifier: number;
  RadarHighAltWeaponRangeModifier: number;
  IsLaserDesignator: boolean;
  LaserMaxRange: number;
  IsInfantrySprint: boolean;
  SprintDuration: number;
  SprintCooldown: number;
  IsSmoke: boolean;
  SmokeAmmunitionQuantity: number;
  SmokeCooldown: number;
  IsAPS: boolean;
  APSHitboxProportion?: number;
  APSQuantity: number;
  APSCooldown: number;
  APSResupplyTime: number;
  IsDecoy: boolean;
  DecoyQuantity: number;
  DecoyAccuracyMultiplier?: number;
  DecoyDuration?: number;
  DecoyCooldown?: number;
  IsResupplyAbility?: boolean;
}

export interface RawSquadMember {
  Id: number;
  UnitId: number;
  PrimaryWeaponId: number | null;
  SpecialWeaponId: number | null;
  DeathPriority?: number;
}

export interface RawSquadWeapon {
  Id: number;
  UnitId: number;
  WeaponId: number;
  Order: number;
}

export interface UnitArsenalGraph {
  slots: RawSlot[];
  options: RawOption[];
  armors: RawArmor[];
  mobility: RawMobility[];
  sensors: RawSensor[];
  turrets: RawTurret[];
  turretUnits: RawTurretUnit[];
  turretWeapons: RawTurretWeapon[];
  weapons: RawWeapon[];
  weaponAmmunitions: RawWeaponAmmo[];
  ammo: RawAmmo[];
  unitArmors: { Id: number; UnitId: number; ArmorId: number }[];
  unitPropulsions: { Id: number; UnitId: number; MobilityId: number }[];
  sensorUnits: { Id: number; UnitId: number; SensorId: number }[];
  abilities: RawAbility[];
  unitAbilities: { Id: number; UnitId: number; AbilityId: number }[];
  squadMembers: RawSquadMember[];
  squadWeapons: RawSquadWeapon[];
  replacementUnits: RawUnit[];
}

export interface UnitArsenalFile {
  unit: RawUnit;
  graph: UnitArsenalGraph;
}

// ---------------------------------------------------------------- 前端解析结果

export interface ResolvedCustomization {
  slotId: number;
  slotName: string;
  optionId: number;
  optionName: string;
  cost: number;
  isDefault: boolean;
}

export interface TargetCapabilities {
  infantry: boolean;
  vehicle: boolean;
  helicopter: boolean;
  aircraft: boolean;
}

export interface ResolvedAmmo {
  id: number;
  name: string;
  quantity: number;
  damage: number;
  armorTargeted: "kinetic" | "explosive";
  penMin: number;
  penMax: number;
  /** 游戏显示米数（raw * 2）；不可打击该高度层时为 null。 */
  groundRange: number | null;
  lowAirRange: number | null;
  highAirRange: number | null;
  lowAirRangeWithRadar: number | null;
  highAirRangeWithRadar: number | null;
  minRange: number | null;
  dispersionH: number | null;
  dispersionV: number | null;
  aoeRadius: number | null;
  supplyCost: number;
  trajectoryType: number;
  canBeIntercepted: boolean;
  laserGuided: boolean;
  topAttack: boolean;
  muzzleVelocity: number;
  maxSpeed: number;
  targets: TargetCapabilities;
}

export interface ResolvedWeapon {
  id: number;
  name: string;
  count: number;
  aimTimeMin: number;
  aimTimeMax: number;
  reloadTimeMin: number;
  reloadTimeMax: number;
  magazineSize: number;
  shotsPerBurstMin: number;
  shotsPerBurstMax: number;
  timeBetweenShots: number;
  timeBetweenBurstsMin: number;
  timeBetweenBurstsMax: number;
  canShootOnTheMove: boolean;
  isRadarDependent: boolean;
  type: number;
  rounds: ResolvedAmmo[];
}

export interface ResolvedAbility {
  kind: "aps" | "smoke" | "sprint" | "radar" | "laser" | "ecm" | "decoy";
  label: string;
  detail: string;
}

export type ResolvedArmor =
  | { kind: "infantry"; scalar: number }
  | { kind: "directional"; kin: [number, number, number, number]; heat: [number, number, number, number] };

export interface ResolvedUnitStats {
  baseCost: number;
  totalCost: number;
  maxHealth: number | null;
  armor: ResolvedArmor | null;
  soldiers: number;
  seats: number;
  weightKg: number | null;
  liftKg: number;
  opticsGround: number | null;
  opticsLowAir: number | null;
  opticsHighAir: number | null;
  opticsLowAirRadar: number | null;
  opticsHighAirRadar: number | null;
  stealth: number | null;
  roadSpeed: number | null;
  offRoadSpeed: number | null;
  reverseSpeed: number | null;
  waterSpeed: number | null;
  cruiseSpeed: number | null;
  afterburnerSpeed: number | null;
  turnRate: number | null;
  amphibious: boolean;
  airDroppable: boolean;
  hasRadar: boolean;
  radarLowWeaponMult: number;
  radarHighWeaponMult: number;
  abilities: ResolvedAbility[];
}

export interface ResolvedUnitLoadout {
  unitId: number;
  effectiveUnitId: number;
  baseName: string;
  customizations: ResolvedCustomization[];
  stats: ResolvedUnitStats;
  weapons: ResolvedWeapon[];
}

export type RangeRingKind = "ground" | "lowAir" | "highAir" | "min";

export interface WeaponRangeRing {
  kind: RangeRingKind;
  /** 游戏面板显示米数（如 500、3900、5850）。 */
  displayMeters: number;
  /** 对应三维场景的世界坐标半径（displayMeters / 2）。 */
  worldRadius: number;
  label: string;
  weapons: string[];
}
