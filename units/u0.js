(()=>{
const QUIZ={q0:[
{q:"In 'consumption depends on income', income is the…",o:["dependent variable","independent variable","error term","parameter"],a:1,e:"The input/cause, on the X axis."},
{q:"Slope of the line through (80, 65) and (100, 77):",o:["0.6","12","1.67","17"],a:0,e:"12/20 = 0.6."},
{q:"Σ(Xᵢ − X̄) always equals…",o:["n","X̄","0","ΣX²"],a:2,e:"Deviations from the mean cancel out."},
{q:"ln(XY) equals…",o:["ln X · ln Y","ln X + ln Y","X ln Y","ln X − ln Y"],a:1,e:"Logs turn products into sums."},
{q:"var(a + bX) equals…",o:["a + b var(X)","b var(X)","b² var(X)","a² + b² var(X)"],a:2,e:"Adding a constant doesn't change spread; scaling by b multiplies the variance by b²."},
{q:"At a minimum of a smooth function, the first derivative is…",o:["positive","negative","zero","undefined"],a:2,e:"The first-order condition; the second derivative is positive there."},
{q:"An estimator is unbiased if…",o:["its variance is zero","its expected value equals the true parameter","n is large","it is normal"],a:1,e:"E(θ̂) = θ."},
{q:"t² with k df equals…",o:["χ² with k df","F with (1, k) df","N(0,1)","F with (k, 1) df"],a:1,e:"A squared t is an F with one numerator df."}]};
const FLASH=[
[R`Dependent vs independent variable.`,R`Independent (X): the input or cause, also called regressor or explanatory variable. Dependent (Y): the output that depends on X, also called regressand or response.`,"0.2"],
[R`What is a function?`,R`A rule giving exactly one output for each input: \(\Y=f(\X)\).`,"0.2"],
[R`Parameter vs variable.`,R`A variable takes different values in the data; a parameter is a fixed but unknown constant of the relationship (e.g. \(\b2\)).`,"0.1"],
[R`Slope and intercept of a line.`,R`Intercept: Y when X = 0. Slope: change in Y per one-unit change in X, \(\Delta\Y/\Delta\X\).`,"0.3"],
[R`Why do deviations from the mean sum to zero?`,R`\(\sum(\X_i-\Xb)=\sum\X_i-n\Xb=n\Xb-n\Xb=0\).`,"0.5"],
[R`Covariance vs correlation.`,R`Covariance shows the direction of co-movement but depends on units; correlation divides by both standard deviations, so it is unit-free and lies between −1 and +1.`,"0.5"],
[R`Why does a change in ln X approximate a percentage change?`,R`\(d\ln\X=d\X/\X\), the relative change; times 100 gives the percentage.`,"0.6"],
[R`Define elasticity.`,R`Percentage change in Y divided by percentage change in X: \(\frac{d\Y}{d\X}\cdot\frac{\X}{\Y}\).`,"0.6"],
[R`First- and second-order conditions for a minimum.`,R`First derivative = 0; second derivative > 0.`,"0.7"],
[R`What is a partial derivative?`,R`The derivative with respect to one variable, holding all others constant.`,"0.7"],
[R`State two rules of expectation.`,R`\(\E(a+b\X)=a+b\E(\X)\); \(\E(\X+\Y)=\E(\X)+\E(\Y)\).`,"0.9"],
[R`What is conditional expectation?`,R`The mean of Y among cases with a given value of X, \(\E(\Y\mid\X)\).`,"0.9"],
[R`Define degrees of freedom.`,R`The number of independent observations left after estimating parameters (n − 1 for a variance, n − k in regression).`,"0.10"],
[R`Estimator vs estimate.`,R`An estimator is a formula (rule); an estimate is the number it produces in a particular sample.`,"0.11"],
[R`What is a standard error?`,R`The standard deviation of an estimator's sampling distribution, a measure of its precision.`,"0.11"],
[R`When does a matrix have an inverse?`,R`When it is square and its determinant is non-zero.`,"0.12"]];
const FIVE=[
[R`Explain the dependent and independent variables, with examples and alternative names.`,R`<ol><li>Y = f(X): Y depends on X.</li><li>Independent (X): explanatory, regressor, predictor, exogenous; plotted on the horizontal axis.</li><li>Dependent (Y): explained, regressand, response, endogenous; vertical axis.</li><li>Theory decides which is which: consumption depends on income; sales on advertising.</li><li>In econometrics Y also depends on a random error u, so the relation is stochastic.</li></ol>`],
[R`Define mean, variance, covariance and correlation, and compute them for X = 2, 4, 6 and Y = 1, 3, 8.`,R`<ol><li>\(\Xb=4\), \(\Yb=4\).</li><li>x = −2, 0, 2; y = −3, −1, 4.</li><li>\(\sum\x^2=8\) → var(X) = 8/2 = 4; \(\sum\y^2=26\) → var(Y) = 13.</li><li>\(\sum\x\y=6+0+8=14\) → cov = 7.</li><li>\(r=14/\sqrt{8\times26}=14/14.42=0.971\).</li></ol>`],
[R`State the rules of expectation and variance used in regression.`,R`<ol><li>\(\E(a)=a\), \(\E(a+b\X)=a+b\E(\X)\).</li><li>\(\E(\X+\Y)=\E(\X)+\E(\Y)\).</li><li>\(\var(a+b\X)=b^2\var(\X)\).</li><li>\(\var(\X\pm\Y)=\var\X+\var\Y\pm2\cov(\X,\Y)\).</li><li>\(\cov(\X,\Y)=\E(\X\Y)-\E\X\,\E\Y\); zero if independent.</li></ol>`],
[R`Describe the normal, χ², t and F distributions and how they are linked.`,R`<ol><li>Normal: bell-shaped, symmetric; Z = (X − μ)/σ ~ N(0,1).</li><li>χ²ₖ: sum of k squared independent standard normals; positive, skewed.</li><li>tₖ = Z/√(χ²ₖ/k): fatter tails than the normal, approaches it as k grows.</li><li>F = (χ²₁/k₁)/(χ²₂/k₂): ratio of variances.</li><li>tₖ² = F(1, k). They are used for testing coefficients, joint hypotheses and variances.</li></ol>`]];
const TEN=[[R`Explain the statistical background needed for regression: population and sample, estimators and their properties, and hypothesis testing.`,R`<p><b>Definition.</b> Inference draws conclusions about a population from a sample.</p><p><b>Model.</b> Population parameter θ (e.g. μ or \(\b2\)); estimator \(\hat\theta\) computed from the sample.</p><p><b>Derivation.</b> Example: \(\Xb=\frac1n\sum\X_i\). \(\E(\Xb)=\frac1n\sum\E(\X_i)=\mu\), so unbiased. \(\var(\Xb)=\frac{1}{n^2}\sum\var(\X_i)=\sigma^2/n\) (independent draws), which shrinks as n grows, so it is consistent. Standardise: \(Z=(\Xb-\mu)/(\sigma/\sqrt n)\sim N(0,1)\); with σ estimated by S, \(t=(\Xb-\mu)/(S/\sqrt n)\sim t_{n-1}\).</p><p><b>Assumptions.</b> Random sampling, independence, normality (or large n).</p><p><b>Interpretation.</b> Unbiased: right on average. Efficient: least variance. Consistent: converges to the truth. Test H₀ by comparing the t statistic with the critical value at level α; a CI is estimate ± t × se.</p><p><b>Numerical illustration.</b> Incomes of the 10 families: \(\Xb=170\), \(S^2=33000/9=3666.7\), S = 60.55, se = 60.55/√10 = 19.15. Test μ = 120: t = (170 − 120)/19.15 = 2.61 > t₀.₀₂₅,₉ = 2.262 → reject.</p><p><b>Limitations.</b> Results depend on the assumptions; failing to reject ≠ proving H₀; statistical vs practical significance.</p>`]];
const NUMS=[
[R`Find the line through (2, 7) and (6, 15).`,R`<ol><li>Slope = (15 − 7)/(6 − 2) = 2.</li><li>7 = a + 2(2) → a = 3.</li><li>Y = 3 + 2X.</li></ol>`],
[R`X = 80, 100, 120 (three families). Find \(\sum\X\), \(\Xb\), \(\sum\x^2\) both directly and by the shortcut \(\sum\X^2-n\Xb^2\).`,R`<ol><li>\(\sum\X=300\), \(\Xb=100\).</li><li>Deviations −20, 0, 20 → \(\sum\x^2=800\).</li><li>Shortcut: \(\sum\X^2=6400+10000+14400=30800\); \(30800-3(100)^2=800\). ✓</li></ol>`],
[R`Minimise \(f(b)=(10-2b)^2+(4-b)^2\).`,R`<ol><li>\(f'(b)=2(10-2b)(-2)+2(4-b)(-1)=-40+8b-8+2b=10b-48\).</li><li>Set 0: b = 4.8.</li><li>\(f''=10>0\) → minimum.</li></ol>`],
[R`A price rises from 50 to 55 and quantity falls from 200 to 190. Find the percentage changes, the elasticity and the log approximation.`,R`<ol><li>%ΔP = 10%, %ΔQ = −5%.</li><li>Elasticity = −5/10 = −0.5.</li><li>Logs: ln55 − ln50 = 0.0953; ln190 − ln200 = −0.0513; ratio = −0.538 (close).</li></ol>`],
[R`Invert \(A=\begin{bmatrix}10&1700\\1700&322000\end{bmatrix}\) and use it with \(\Xm'\yv=\begin{bmatrix}1110\\205500\end{bmatrix}\) to get the OLS coefficients.`,R`<ol><li>det = 10(322000) − 1700² = 330000.</li><li>\(A^{-1}=\frac{1}{330000}\begin{bmatrix}322000&-1700\\-1700&10\end{bmatrix}\).</li><li>\(\bh1=(322000\times1110-1700\times205500)/330000=(357420000-349350000)/330000=24.4545\).</li><li>\(\bh2=(-1700\times1110+10\times205500)/330000=(-1887000+2055000)/330000=0.5091\). The same OLS answer as Unit 1.</li></ol>`]];
const CHECK=[["Foundations",[["s0-var","Variables, constants, parameters, scales"],["s0-fn","Functions; dependent and independent variables"],["s0-line","Straight line: slope and intercept"],["s0-sum","Summation sign and rules"],["s0-desc","Mean, deviations, variance, covariance, correlation"],["s0-log","Exponents, logs, percentage change, elasticity"],["s0-calc","Derivatives, partial derivatives, minimisation"],["s0-prob","Probability and random variables"],["s0-exp","Expected value and variance rules; conditional expectation"],["s0-dist","Normal, χ², t, F; degrees of freedom"],["s0-inf","Population, sample, estimators, testing basics"],["s0-mat","Matrix basics"]]]];
UNITS.u0={quiz:QUIZ,flash:FLASH,five:FIVE,ten:TEN,nums:NUMS,check:CHECK,init(){
/* foundations labs */
{const svg=$("lnSvg");function run(){const a=+$("lnA").value,b=+$("lnB").value;$("lnAv").textContent=a;$("lnBv").textContent=b.toFixed(1);
const f=frame(svg,[-6,6],[-8,8],{xt:[-4,-2,0,2,4],yt:[-6,-3,0,3,6],xl:"X",yl:"Y",L:30});
el("line",{x1:f.sx(0),y1:f.sy(-8),x2:f.sx(0),y2:f.sy(8),stroke:"var(--mute)"},svg);el("line",{x1:f.sx(-6),y1:f.sy(0),x2:f.sx(6),y2:f.sy(0),stroke:"var(--mute)"},svg);
el("line",{x1:f.sx(-6),y1:f.sy(a-6*b),x2:f.sx(6),y2:f.sy(a+6*b),stroke:"#5c6bc0","stroke-width":3},svg);
el("circle",{cx:f.sx(0),cy:f.sy(a),r:6,fill:"#8b5cf6"},svg);
el("line",{x1:f.sx(2),y1:f.sy(a+2*b),x2:f.sx(3),y2:f.sy(a+2*b),stroke:"#1f9d55","stroke-width":3},svg);el("line",{x1:f.sx(3),y1:f.sy(a+2*b),x2:f.sx(3),y2:f.sy(a+3*b),stroke:"#2f7de1","stroke-width":3},svg);
txt(svg,f.sx(3)+6,f.sy(a+2.5*b)+4,"rise b",{fill:"#2f7de1","font-weight":800});
$("lnOut").innerHTML=`Y = ${a} + ${b.toFixed(1)}X. Crosses the Y axis at <b>${a}</b>. Each 1-unit step right (green) moves Y by <b>${b.toFixed(1)}</b> (blue). ${b>0?"Upward: Y rises with X.":b<0?"Downward: Y falls as X rises.":"Flat: Y does not depend on X."}`}
["lnA","lnB"].forEach(i=>$(i).addEventListener("input",run));run()}
{function run(){const p=s=>s.split(/[ ,;]+/).filter(Boolean).map(Number).filter(Number.isFinite);const X=p($("dX").value),Y=p($("dY").value);const n=Math.min(X.length,Y.length);
if(n<2){$("dOut").textContent="Enter at least 2 X and 2 Y values.";return}const xs=X.slice(0,n),ys=Y.slice(0,n),s=a=>a.reduce((u,v)=>u+v,0);const xm=s(xs)/n,ym=s(ys)/n;
const sxx=s(xs.map(x=>(x-xm)**2)),syy=s(ys.map(y=>(y-ym)**2)),sxy=s(xs.map((x,i)=>(x-xm)*(ys[i]-ym))),sdx=s(xs.map(x=>x-xm));
$("dOut").innerHTML=`n = ${n}<br>ΣX = ${fx(s(xs),2)}, X̄ = <b>${fx(xm,3)}</b> · ΣY = ${fx(s(ys),2)}, Ȳ = <b>${fx(ym,3)}</b><br>Σx (deviations) = ${fx(Math.abs(sdx)<1e-9?0:sdx,3)} ← always 0<br>Σx² = ${fx(sxx,2)} (check: ΣX² − nX̄² = ${fx(s(xs.map(x=>x*x))-n*xm*xm,2)})<br>Var(X) = Σx²/(n−1) = <b>${fx(sxx/(n-1),3)}</b>, SD = ${fx(Math.sqrt(sxx/(n-1)),3)}<br>Var(Y) = ${fx(syy/(n-1),3)}, SD = ${fx(Math.sqrt(syy/(n-1)),3)}<br>Σxy = ${fx(sxy,2)}, Cov(X,Y) = <b>${fx(sxy/(n-1),3)}</b><br>Correlation r = <b>${fx(sxy/Math.sqrt(sxx*syy),4)}</b> · Σxy/Σx² = ${fx(sxy/sxx,4)} (this ratio becomes the OLS slope)`}
["dX","dY"].forEach(i=>$(i).addEventListener("input",run));run()}
{const svg=$("mnSvg");function run(){const b=+$("mnB").value;$("mnBv").textContent=b.toFixed(1);const fn=x=>(10-2*x)**2,d=-4*(10-2*b);
const f=frame(svg,[0,10],[0,110],{xt:[0,2,4,6,8,10],yt:[0,50,100],xl:"b",yl:"f(b)",L:36});let p="";for(let x=0;x<=10;x+=0.1)p+=(p?"L":"M")+f.sx(x)+","+f.sy(Math.min(110,fn(x)));el("path",{d:p,fill:"none",stroke:"#5c6bc0","stroke-width":3},svg);
const y0=fn(b),x1=Math.max(0,b-1.5),x2=Math.min(10,b+1.5),cl=v=>Math.max(0,Math.min(110,v));el("line",{x1:f.sx(x1),y1:f.sy(cl(y0+d*(x1-b))),x2:f.sx(x2),y2:f.sy(cl(y0+d*(x2-b))),stroke:"#e0453a","stroke-width":2.5},svg);el("circle",{cx:f.sx(b),cy:f.sy(Math.min(110,y0)),r:6,fill:"#e0453a"},svg);
$("mnOut").innerHTML=`f(b) = (10 − 2b)² = ${fx(y0,2)} · slope f′(b) = −4(10 − 2b) = <b>${fx(d,2)}</b><br>${Math.abs(d)<0.01?"<b>Slope is zero: this is the minimum (b = 5).</b>":d<0?"Slope negative: move right to go down.":"Slope positive: move left to go down."}`}
$("mnB").addEventListener("input",run);run()}
{const svg=$("distSvg");const f=frame(svg,[-4,10],[0,0.42],{xt:[-4,-2,0,2,4,6,8,10],L:10,B:24});const plot=(g,c)=>{let d="";for(let x=-4;x<=10;x+=0.05){const y=g(x);if(Number.isFinite(y))d+=(d?"L":"M")+f.sx(x)+","+f.sy(Math.min(0.42,y))}el("path",{d,fill:"none",stroke:c,"stroke-width":3},svg)};
plot(x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI),"#8b5cf6");plot(x=>tpdf(x,3),"#e0453a");plot(x=>x>0?x*Math.exp(-x/2)/4:NaN,"#1f9d55");
txt(svg,f.sx(0),f.sy(0.41),"N(0,1)",{"text-anchor":"middle",fill:"#8b5cf6","font-weight":800});txt(svg,f.sx(-2.6),f.sy(0.12),"t₃",{fill:"#e0453a","font-weight":800});txt(svg,f.sx(4.5),f.sy(0.17),"χ²₄",{fill:"#1f9d55","font-weight":800})}
}};})();
