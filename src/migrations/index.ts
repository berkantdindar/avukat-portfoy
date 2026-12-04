import * as migration_20261204_192343_initial from './20261204_192343_initial';

export const migrations = [
  {
    up: migration_20261204_192343_initial.up,
    down: migration_20261204_192343_initial.down,
    name: '20261204_192343_initial'
  },
];
