window.onscroll = function() {
    var theta = document.documentElement.scrollTop / 100 % Math.PI;
document.getElementById('bm_logo').style.transform ='rotate(' + theta + 'rad)';
}