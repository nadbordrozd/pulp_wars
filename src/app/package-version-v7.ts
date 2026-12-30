import { version } from "../../package.json";

/**
 * The version of package.json, for the game log export and the error report
 * (bead pulp_wars-511w). This is the only module of the game that reads that
 * file, and it takes this one field by its name: the bundler then leaves the
 * scripts and the dependency list out of the page. The build fails when they
 * are in it again (scripts/build/package-json-guard-plugin.ts).
 */
export const PACKAGE_VERSION_V7: string = version;
