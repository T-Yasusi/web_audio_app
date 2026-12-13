import read_riff from './../sf/read_riff.ts'
import parseSF from './../sf/parse.ts'
import manager from './../web_audio/manager.ts'

import myDB from './myDB.ts'

function set_select(buffer: ArrayBuffer){
    const select = document.getElementById('sf_file');
    const bytes = new Uint8Array(buffer);
    const riff = read_riff(bytes);
    const sf_data = parseSF(riff);

    const option = document.createElement('option');
    option.id = "sf_"+manager.sf_files.length;
    option.value = String(manager.sf_files.length);
    const info = sf_data.info as { name?: string };
    option.innerHTML = info.name ?? "";
    select!.appendChild(option);
	
    manager.sf_files.push(sf_data);
}

export default async function load_sf_file(){
    const json = await fetch("json/sf_file.json").then(a => a.json()) as Array<{ path: string, licence: string, url: string }>;
    console.log(json);
    for( const sf_file of Object.values(json) ){
	const response = await fetch(sf_file.path);
	set_select(await response.arrayBuffer());
    }

    for( const record of await myDB.loadSoundFont() ){
	set_select(await record.arrayBuffer());
    }
}

const input = document.querySelector<HTMLInputElement>("#upload_sf");

input?.addEventListener("change", async () => {
    const file = input.files?.[0];

    if (!file) return;

    myDB.saveSoundFont(file);

    set_select(await file.arrayBuffer());
});
