/**
 * Sound effects (bead pulp_wars-2yc.10, docs/ui/SOUND.md). Importing this
 * module creates nothing: no audio context, no listener, no timer.
 */
export {
  AUDIO_SETTINGS_STORAGE_KEY_V1,
  AUDIO_VOLUME_STEP_V1,
  DEFAULT_AUDIO_SETTINGS_V1,
  MUSIC_SETTINGS_STORAGE_KEY_V1,
  clampAudioVolumeV1,
  loadAudioSettingsV1,
  parseStoredAudioSettingsV1,
  storeAudioSettingsV1,
  type AudioSettingsV1,
} from "./audio-settings";
export {
  GameAudioV1,
  audioVolumeGainV1,
  createBrowserGameAudioV1,
  type GameAudioOptionsV1,
  type GameMusicStateV1,
  type SoundLogEntryV1,
  type SoundRequestOutcomeV1,
} from "./game-audio";
export {
  DEFAULT_CATEGORY_GAINS_V1,
  DEFAULT_COALESCE_MS_V1,
  DEFAULT_MAX_VOICES_V1,
  SoundMixerV1,
  type SoundMixerOptionsV1,
  type SoundOutputV1,
  type SoundPlayOptionsV1,
  type SoundPlayOutcomeV1,
  type SoundStartV1,
} from "./mixer";
export {
  MUSIC_CROSSFADE_SECONDS_V1,
  MUSIC_FADE_IN_SECONDS_V1,
  MUSIC_FADE_OUT_SECONDS_V1,
  MusicPlayerV1,
  type MusicPlayerOptionsV1,
  type MusicPlayerStateV1,
  type MusicTrackV1,
  type MusicVoiceStateV1,
} from "./music-player";
export {
  THEME_MUSIC_OUTPUT_V1,
  THEME_MUSIC_PUBLIC_PATH_V1,
  THEME_MUSIC_TRACKS_V1,
  themeMusicUrlV1,
  type ThemeMusicOutputV1,
  type ThemeMusicTrackV1,
} from "./theme-music";
export {
  STAND_IN_THEME_FACTIONS_V1,
  playedThemeOfFactionV1,
  themeForSceneV1,
  type MusicSceneV1,
} from "./theme-scene";
export {
  SOUND_CATEGORIES_V1,
  SOUND_IDS_V1,
  SOUND_MANIFEST_V1,
  SOUND_THEMES_V1,
  SOUND_TITLE_THEME_ID_V1,
  midiHzV1,
  soundRecipeV1,
  soundThemeOfFactionV1,
  type SoundCategoryV1,
  type SoundEntryV1,
  type SoundIdV1,
  type SoundKeyV1,
  type SoundSourceV1,
  type SoundThemeEntryV1,
  type SoundThemeIdV1,
} from "./sound-manifest";
export {
  playableRecipeV1,
  playableSoundFileUrlsV1,
  playableSoundIdsV1,
  playableSoundV1,
  type PlayableSoundV1,
} from "./playable-sound";
export {
  MOVE_SOUND_REPEAT_TILES_V7,
  OTHER_PLAYER_BUILD_GAIN_V7,
  OTHER_PLAYER_MOVE_GAIN_V7,
  ROAD_LINK_SOUND_GAIN_V7,
  ROAD_LINK_SOUND_V7,
  hurtSoundOfUnitV7,
  moveSoundOfUnitV7,
  soundCuesForBoundaryV7,
  soundCuesForStepV7,
  type BoundarySoundCuesV7,
  type PresentationStepCueV7,
  type SoundCueV1,
} from "./sound-events-v7";
export {
  soundTableMarkdownV1,
  soundTableRowsV1,
  type SoundTableRowV1,
} from "./sound-table";
export {
  SYNTH_SAMPLE_RATE_V1,
  measureSynthSamplesV1,
  renderSynthRecipeV1,
  synthRecipeDurationMsV1,
  type SynthLayerV1,
  type SynthMeasurementV1,
  type SynthRecipeV1,
  type SynthWaveV1,
} from "./synth";
export {
  clearSoundFilesV1,
  prefetchSoundFilesV1,
  requestedSoundFilesV1,
  soundFileBytesV1,
  type SoundFileFetchV1,
} from "./sound-file-store";
export {
  STOCK_SOUND_PICKS_STORAGE_KEY_V1,
  isStockSoundChoiceV1,
  loadStockSoundPicksV1,
  parseStockSoundPicksV1,
  stockSoundChoiceV1,
  stockSoundPickLinesV1,
  stockSoundPickSummaryV1,
  storeStockSoundPicksV1,
  type StockSoundPickLineV1,
  type StockSoundPicksV1,
} from "./stock-sound-picks";
export {
  STOCK_SOUNDS_ENABLED_V1,
  STOCK_SOUNDS_PARAMETER_V1,
  STOCK_SOUNDS_V1,
  STOCK_SOUND_ALL_CLIPS_V1,
  STOCK_SOUND_BUNDLE_V1,
  STOCK_SOUND_CLIPS_V1,
  STOCK_SOUND_GENERATED_CHOICE_V1,
  STOCK_SOUND_GENERATED_V1,
  STOCK_SOUND_LICENCE_V1,
  STOCK_SOUND_OUTPUT_V1,
  STOCK_SOUND_PUBLIC_PATH_V1,
  stockSoundCandidateV1,
  stockSoundClipV1,
  stockSoundUrlV1,
  stockSoundV1,
  stockSoundsEnabledV1,
  type StockSoundCandidateV1,
  type StockSoundClipV1,
  type StockSoundConfidenceV1,
  type StockSoundGeneratedV1,
  type StockSoundOutputV1,
  type StockSoundV1,
} from "./stock-sounds";
export {
  ELEVENLABS_FIRST_TAKE_V1,
  ELEVENLABS_SOUNDS_V1,
  ELEVENLABS_SOUND_MODEL_V1,
  ELEVENLABS_SOUND_PROVENANCE_V1,
  elevenLabsSoundV1,
  type ElevenLabsSoundV1,
  type ElevenLabsTakeV1,
} from "./elevenlabs-sounds";
export {
  SOUND_ALL_CLIPS_V1,
  SOUND_CHOICE_SETS_V1,
  SOUND_DEFAULT_CLIPS_V1,
  SOUND_GENERATED_CHOICE_V1,
  SOUND_USER_PICKS_V1,
  soundCandidateOrdinalV1,
  soundCandidateSecondsV1,
  soundCandidateUrlV1,
  soundCandidateV1,
  soundChoiceSetV1,
  soundUserPickV1,
  type ElevenLabsCandidateV1,
  type SoundCandidateV1,
  type SoundChoiceSetV1,
  type SoundClipV1,
  type SoundUserPickV1,
  type StockCandidateV1,
} from "./sound-choices";
export {
  createWebAudioOutputV1,
  type WebAudioOutputOptionsV1,
  type WebAudioOutputV1,
} from "./web-audio-output";
