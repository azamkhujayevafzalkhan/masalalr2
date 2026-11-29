{
  // Boolean 1

  let a = Number(prompt("A="));

  let b = a > 0;

  console.log(b);
}

{
  // Boolean 2

  let c = Number(prompt("A="));

  let d = c % 2 != 0;

  console.log(d);
}

{
  // Boolean 3

  let e = Number(prompt("A="));

  let f = Number(prompt("B="));

  let g = e > 2 && f <= 3;

  console.log(g);
}

{
  // Boolean 4

  let h = Number(prompt("A="));

  let i = Number(prompt("B="));

  let j = Number(prompt("C="));

  let k = h <= i && i <= j;

  console.log(k);
}
{
  // Boolean 5

  let l = Number(prompt("A="));

  let m = Number(prompt("B="));

  let n = Math.abs(l % 2) == Math.abs(m % 2);

  console.log(n);
}

{
  // Boolean 6

  let o = Number(prompt("A="));

  let p = Number(prompt("B="));

  let q = Number(prompt("C="));

  let r = o > 0 || p > 0 || q > 0;

  console.log(r);
}

{
  // Boolean 7

  let s = Math.abs(Number(prompt("Uch xonali son=")));

  let t = Math.floor(s / 100);

  let u = Math.floor(s / 10) % 10;

  let v = s % 10;

  let w = t == u && u == v;

  console.log(w);
}
{
  // Boolean 8

  let x = Number(prompt("A="));

  let y = Number(prompt("B="));

  let z = Number(prompt("C="));

  let aa = x == y || x == z || y == z;

  console.log(aa);
}

{
  // Boolean 9

  let ab = Number(prompt("x1="));

  let ac = Number(prompt("y1="));

  let ad = Number(prompt("x2="));

  let ae = Number(prompt("y2="));

  let af = ab == ad || ac == ae || Math.abs(ab - ad) == Math.abs(ac - ae);

  console.log(af);
}
console.log(ishladi);

