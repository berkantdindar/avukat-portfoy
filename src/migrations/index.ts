import * as migration_20261204_192343_initial from './20261204_192343_initial';
import * as migration_20261206_120413_area_icons from './20261206_120413_area_icons';
import * as migration_20261206_123134_show_on_home from './20261206_123134_show_on_home';
import * as migration_20261211_180554_tbb_registration_no from './20261211_180554_tbb_registration_no';

export const migrations = [
  {
    up: migration_20261204_192343_initial.up,
    down: migration_20261204_192343_initial.down,
    name: '20261204_192343_initial',
  },
  {
    up: migration_20261206_120413_area_icons.up,
    down: migration_20261206_120413_area_icons.down,
    name: '20261206_120413_area_icons',
  },
  {
    up: migration_20261206_123134_show_on_home.up,
    down: migration_20261206_123134_show_on_home.down,
    name: '20261206_123134_show_on_home',
  },
  {
    up: migration_20261211_180554_tbb_registration_no.up,
    down: migration_20261211_180554_tbb_registration_no.down,
    name: '20261211_180554_tbb_registration_no',
  },
];
