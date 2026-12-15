import enabled_channels from '../enabled_channels.ts'
import draw_sequencer from './sequencer/draw.ts'

function init(){
    const elem = document.getElementById('draw-channel');
    const table = document.createElement('table');

    elem?.appendChild(table);
    for( let i=0; i<16; i++ ){
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>チャンネル ${i}<td id = "nnote-ch-${i}"><td><input type = "checkbox" id = "draw-${i}" checked>`
        table.appendChild(tr);
    }

    for( let i=0; i<16; i++ ){
        document.getElementById(`draw-${i}`)?.addEventListener('change', (e: Event) => {
            enabled_channels[i] = (e.target as HTMLInputElement).checked;
        });
        document.getElementById(`draw-${i}`)?.addEventListener('change', draw_sequencer);
    }
}

if( document.readyState === 'loading' ){
    document.addEventListener('DOMContentLoaded', init, { once: true });
}
else{
    init();
}

