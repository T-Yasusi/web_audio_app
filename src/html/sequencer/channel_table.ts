import draw_sequencer from './draw.ts'
import enabled_channels from '../../enabled_channels.ts'

const all_elem = document.getElementById('draw-all');
const track_elem = document.getElementById('draw-channel');

all_elem?.addEventListener('change', ()=> {
    if( track_elem ) track_elem.style.display = (all_elem as HTMLInputElement).checked ? 'none' : 'block';

    if( (all_elem as HTMLInputElement).checked )
	for( let i=0; i<16; i++ ) enabled_channels[i] = true;
});
all_elem?.dispatchEvent(new Event('change'));

// window.addEventListener('DOMContentLoaded', ()=>{
//     const elem = document.getElementById('draw-channel');
//     const table = document.createElement('table');
    
//     elem?.appendChild(table);
//     for( let i=0; i<16; i++ ){
// 	const tr = document.createElement('tr');
// 	tr.innerHTML = `<td>チャンネル ${i}<td id = "nnote-ch-${i}"><td><input type = "checkbox" id = "draw-${i}" checked>`
// 	table.appendChild(tr);
//     }

//     for( let i=0; i<16; i++ ){
// 	document.getElementById(`draw-${i}`)?.addEventListener('change', (e: Event) => {
// 	    enabled_channels[i] = (e.target as HTMLInputElement).checked;
// 	});
// 	document.getElementById(`draw-${i}`)?.addEventListener('change', draw_sequencer);
//     }    
// });

all_elem?.addEventListener('change', draw_sequencer);

