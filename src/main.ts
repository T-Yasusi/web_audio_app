import './style.css'

import { CHORUS_WET, REVERB_WET, CHORUS_DEPTH } from './web_audio/parameters.ts'

import './play_midi.ts'
import './html/DOMContentLoaded.ts'
import './html/set_tune_slider.ts'
import './html/set_midi_info.ts'
import './html/animate.ts'

import set_checkbox_display from './html/set_checkbox_display.ts'
set_checkbox_display(document.getElementById('disp_audio_context') as HTMLInputElement,
		     document.getElementById('audio_context') as HTMLElement, false);

set_checkbox_display(document.getElementById('disp_file_select') as HTMLInputElement,
		     document.getElementById('file_select') as HTMLElement);

set_checkbox_display(document.getElementById('disp_controller') as HTMLInputElement,
		     document.getElementById('controller') as HTMLElement, false);
set_checkbox_display(document.getElementById('disp_chorus_controll') as HTMLInputElement,
		     document.getElementById('chorus_controll') as HTMLElement);
set_checkbox_display(document.getElementById('disp_reverb_controll') as HTMLInputElement,
		     document.getElementById('reverb_controll') as HTMLElement);

set_checkbox_display(document.getElementById('disp_midi_info') as HTMLInputElement,
		     document.getElementById('midi_info') as HTMLElement, false);
set_checkbox_display(document.getElementById('disp_midi_channels') as HTMLInputElement,
		     document.getElementById('midi_channels') as HTMLElement);

import set_value_slider from './html/set_value_slider.ts'
set_value_slider(0.3,
                 document.getElementById('volume') as HTMLInputElement,
                 document.getElementById('volume_slider') as HTMLInputElement, 1/0.3);

set_value_slider(CHORUS_WET,
                 document.getElementById('chorus-wet') as HTMLInputElement,
                 document.getElementById('chorus-wet-slider') as HTMLInputElement);

set_value_slider(CHORUS_DEPTH,
                 document.getElementById('chorus-depth') as HTMLInputElement,
                 document.getElementById('chorus-depth-slider') as HTMLInputElement);

set_value_slider(REVERB_WET,
                 document.getElementById('reverb-wet') as HTMLInputElement,
                 document.getElementById('reverb-wet-slider') as HTMLInputElement);

import load_sf_file from './html/load_sf_file.ts'
import load_midi_file from './html/load_midi_file.ts'

Promise.all([
    load_sf_file(),
    load_midi_file()
]).then(()=> {
    (document.getElementById('play_midi')! as HTMLButtonElement).disabled = false;
    document.getElementById('midi_file')!.dispatchEvent(new Event('change'));
});


