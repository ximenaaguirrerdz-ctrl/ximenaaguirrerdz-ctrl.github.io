/* Cielo según la hora local de quien visita: amanecer, mañana con sol, día, tarde dorada, anochecer y noche en azul de hora azul.
   Para probar una hora: añade ?hora=22 a la URL. */
(function(){
  var q=new URLSearchParams(location.search).get('hora');
  var d=new Date(),h=(q!==null&&!isNaN(parseFloat(q)))?((parseFloat(q)%24)+24)%24:d.getHours()+d.getMinutes()/60;
  // [hora, cielo bajo, cielo alto, nubes, sol (rgb + fuerza), noche 0-1]
  var K=[
    [0,  [.25,.34,.55],[.36,.46,.66],[.62,.68,.80],[.80,.84,.92,.16],1],
    [5,  [.27,.36,.57],[.40,.48,.68],[.64,.69,.81],[.84,.84,.90,.18],1],
    [7,  [.50,.60,.84],[.94,.76,.62],[1,.92,.86],[1,.76,.48,.55],0],
    [9.5,[.50,.74,.93],[.86,.89,.80],[1,.99,.94],[1,.88,.52,.55],0],
    [12, [.47,.71,.91],[.64,.82,.96],[1,1,1],[1,.97,.85,.12],0],
    [16, [.47,.71,.91],[.64,.82,.96],[1,1,1],[1,.95,.80,.15],0],
    [18.5,[.54,.67,.88],[1,.82,.58],[1,.94,.84],[1,.74,.44,.60],0],
    [20, [.32,.40,.62],[.60,.54,.66],[.74,.71,.80],[.94,.66,.58,.26],.55],
    [21.5,[.25,.34,.55],[.36,.46,.66],[.62,.68,.80],[.80,.84,.92,.16],1],
    [24, [.25,.34,.55],[.36,.46,.66],[.62,.68,.80],[.80,.84,.92,.16],1]
  ];
  var i=0;while(i<K.length-2&&h>=K[i+1][0])i++;
  var A=K[i],B=K[i+1],f=(h-A[0])/(B[0]-A[0]);f=f*f*(3-2*f);
  var mix=function(a,b){return a.map(function(x,j){return x+(b[j]-x)*f;});};
  var S={a:mix(A[1],B[1]),b:mix(A[2],B[2]),c:mix(A[3],B[3]),s:mix(A[4],B[4]),n:A[5]+(B[5]-A[5])*f,h:h};
  window.SKYK=S;
  var mid=S.a.map(function(x,j){return Math.round((x*.5+S.b[j]*.5)*255);});
  var r=document.documentElement;
  r.style.setProperty('--cielo','rgb('+mid.join(',')+')');
  if(S.n>.45)r.classList.add('sky-night');
  r.dataset.skyHour=Math.floor(h);
  // uniforms extra para el shader; se llama desde cada página
  window.skyUniforms=function(gl,pr){
    var la=gl.getUniformLocation(pr,'ka'),lb=gl.getUniformLocation(pr,'kb'),lc=gl.getUniformLocation(pr,'kc'),ls=gl.getUniformLocation(pr,'ks'),ln=gl.getUniformLocation(pr,'kn');
    return function(){gl.uniform3fv(la,S.a);gl.uniform3fv(lb,S.b);gl.uniform3fv(lc,S.c);gl.uniform4fv(ls,S.s);gl.uniform1f(ln,S.n);};
  };
})();
