import draw_sequencer from './draw.ts'
import enabled_channels from '../../enabled_channels.ts'

const all_elem = document.getElementById('draw-all');
const track_elem = document.getElementById('draw-channel');

all_elem?.addEventListener('change', ()=> {
    if( track_elem ) track_elem.style.display = (all_elem as HTMLInputElement).checked ? 'none' : 'block';

    if( (all_elem as HTMLInputElement).checked )
	for( let i=0; i<16; i++ ) enabled_channels[i] = true;
});
all_elem?.addEventListener('change', draw_sequencer);

all_elem?.dispatchEvent(new Event('change'));



