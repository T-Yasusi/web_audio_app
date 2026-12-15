import parseMIDI from './../midi/parse.ts'
import build_song from './../midi/build_song.ts'
import manager from './../web_audio/manager.ts'

import myDB from './myDB.ts'

function set_select(buffer: ArrayBuffer, name?: string){
    const select = document.getElementById('midi_file');
    const midi_data = build_song(parseMIDI(new Uint8Array(buffer)));
    const option = document.createElement('option');
    option.id = "midi_"+manager.midi_files.length;
    option.value = String(manager.midi_files.length);
    option.innerHTML = name ? name : "";

    manager.midi_files.push(midi_data);
    select!.appendChild(option);

    (document.getElementById('midi_file')! as HTMLInputElement).dispatchEvent(new Event('change'));
}

export default async function load_midi_file(){
    const json = await fetch("json/midi_file.json").then(a => a.json()) as Array<{ path: string, licence: string, name: string, url: string }>;    
    for( const midi_file of Object.values(json) ){
	const response = await fetch(midi_file.path);
	set_select(await response.arrayBuffer(), midi_file.name);
    }

    const [ keys, files ] = await myDB.loadMidi();
    for( let i = 0; i<keys.length; i++){
	set_select(await files[i].arrayBuffer(), keys[i] as string);
    }
    if( import.meta.env.DEV ) load_test_midi();   // 開発サーバーのときだけ、テスト用 MIDI を追加
}

import { test_songs } from '../midi/make_test.ts'

const input = document.querySelector<HTMLInputElement>("#upload_midi");

input?.addEventListener("change", async () => {
    const file = input.files?.[0];

    if (!file) return;

    myDB.saveMidi(file);

    set_select(await file.arrayBuffer(), file.name);
});


// テスト用 MIDI を、曲の選択肢に追加する。load_midi_file の後に呼ぶ(番号が manager.midi_files の添字になるため)
function load_test_midi(){
    const select = document.getElementById('midi_file') as HTMLSelectElement;

    for( const song of test_songs ){
        manager.midi_files.push(song.make());
        const option = document.createElement('option');
        option.value = String(manager.midi_files.length - 1);
        option.innerHTML = song.name;
        select.appendChild(option);
    }
    select.dispatchEvent(new Event('change'));
}
