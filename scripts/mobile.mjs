import {existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const platform=process.argv[2];
if(!['ios','android'].includes(platform))throw Error('Unsupported platform');
const cap=command=>execFileSync(process.execPath,['node_modules/@capacitor/cli/bin/capacitor',command,platform],{stdio:'inherit'});
if(!existsSync(platform))cap('add');
cap('sync');
