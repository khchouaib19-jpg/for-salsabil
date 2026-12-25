import {startPetals} from './petals.js';
import {startScene} from './scene.js';
import {startMusic} from './music.js';
import {startActions} from './actions.js';
startPetals();startScene();startMusic();startActions();
// verses appear as she reaches them
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');seen.unobserve(e.target);}}),{rootMargin:'0px 0px -12% 0px',threshold:.15});
document.querySelectorAll('.rv,#finale').forEach(e=>seen.observe(e));
