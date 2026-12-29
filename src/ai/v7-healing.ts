/**
 * What a heal is worth to the Normal AI (`pulp_wars-moh3`, 7r158). Every
 * healer restores `HEALER_HEAL_V7`, and any number of them may heal the same
 * unit in a turn. Each heal is valued at the HP the unit still misses when
 * it is cast, so healers stack on a badly hurt unit by themselves and go
 * elsewhere once it is whole.
 */

/** Below this many HP a heal is a scratch: no reason to hurry or to spend. */
export const WORTHWHILE_HEAL_HP_V7 = 2;
/**
 * A heal of scratches only: after everything else the healer could do, its
 * own Heal (300 and more) included, since a healer that acts does not
 * recover.
 */
export const SCRATCH_HEAL_PRIORITY_V7 = 290;
