import type { Note, MidiEvent, MidiFile } from '../../midi/types.ts'
import type { SFFile } from '../../sf/types.ts'
import calc_time from '../../web_audio/calc_time.ts'

export default function draw_note_info(note: Note, midi_json: MidiFile, sf_file: SFFile){
    const names = [ "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B" ];
    (document.getElementById('note_ch') as HTMLElement).textContent = String(note.channel);
    (document.getElementById('note_note') as HTMLElement).textContent
        = `${names[note.midi_note%12]}${Math.floor(note.midi_note/12)-1}`;

    (document.getElementById('note_start_tick') as HTMLElement).textContent = String(note.tick);
    (document.getElementById('note_end_tick') as HTMLElement).textContent = String(note.endTick);

    (document.getElementById('note_start_time') as HTMLElement).textContent = calc_time(note.tick, midi_json.time_table).toFixed(3);
    (document.getElementById('note_end_time') as HTMLElement).textContent = calc_time(note.endTick, midi_json.time_table).toFixed(3);

    const [ bankID, presetID, preset_name ] = get_preset_info(note, midi_json, sf_file);
    (document.getElementById('note_preset') as HTMLElement).textContent = String(presetID);
    (document.getElementById('note_bank') as HTMLElement).textContent = String(bankID);
    (document.getElementById('note_preset_name') as HTMLElement).textContent = String(preset_name);
}

function get_preset_info(note: Note, midi_json: MidiFile, sf_file: SFFile){
    let presetID = 0;
    let bankID = 0;
    for( const ev of midi_json.events ){
        if( (ev as MidiEvent).channel !== note.channel ) continue;
        if( ev.tick > note.tick ) continue;
        if( ev.type === 'programChange' ) presetID = (ev as MidiEvent).data as number;
        if( ev.type === 'controlChange' ){
            const data = (ev as MidiEvent).data as [ number, number ];
            if( data[0] === 0 ) bankID = data[1];
        }
    }
    return [ bankID, presetID, sf_file ? sf_file.presets[128*bankID + presetID].name : 'not found' ];
}
