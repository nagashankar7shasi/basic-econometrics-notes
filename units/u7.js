(()=>{
const HY=[0, 1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1],HX=[8, 16, 18, 11, 12, 19, 20, 13, 9, 10, 17, 18, 14, 20, 6, 19, 16, 10, 8, 18, 22, 16, 12, 11, 16, 11, 20, 18, 11, 10, 17, 13, 21, 20, 11, 8, 17, 16, 7, 17];
const GPA=[[2.66, 20, 0, 0], [2.89, 22, 0, 0], [3.28, 24, 0, 0], [2.92, 12, 0, 0], [4.0, 21, 0, 1], [2.86, 17, 0, 0], [2.76, 17, 0, 0], [2.87, 21, 0, 0], [3.03, 25, 0, 0], [3.92, 29, 0, 1], [2.63, 20, 0, 0], [3.32, 23, 0, 0], [3.57, 23, 0, 0], [3.26, 25, 0, 1], [3.53, 26, 0, 0], [2.74, 19, 0, 0], [2.75, 25, 0, 0], [2.83, 19, 0, 0], [3.12, 23, 1, 0], [3.16, 25, 1, 1], [2.06, 22, 1, 0], [3.62, 28, 1, 1], [2.89, 14, 1, 0], [3.51, 26, 1, 0], [3.54, 24, 1, 1], [2.83, 27, 1, 1], [3.39, 17, 1, 1], [2.67, 24, 1, 0], [3.65, 21, 1, 1], [4.0, 23, 1, 1], [3.1, 21, 1, 0], [2.39, 19, 1, 1]];
const GX=[6,8,10,13,15,20,25,30,35,40],GN=[40,50,60,80,100,70,65,50,40,25],Gn=[8,12,18,28,45,36,39,33,30,20];
const lgs=z=>1/(1+Math.exp(-z)),nd=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
function ncdf(z){const t=1/(1+0.2316419*Math.abs(z)),d=0.3989423*Math.exp(-z*z/2),p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p}
function binfit(X,Y,F,f){const k=X[0].length;let b=Array(k).fill(0),H;for(let it=0;it<60;it++){const g=Array(k).fill(0);H=Array.from({length:k},()=>Array(k).fill(0));X.forEach((x,i)=>{const z=x.reduce((s,v,j)=>s+v*b[j],0),p=Math.min(1-1e-12,Math.max(1e-12,F(z))),d=f(z),w=d*d/(p*(1-p)),r=(Y[i]-p)*d/(p*(1-p));for(let a=0;a<k;a++){g[a]+=x[a]*r;for(let c=0;c<k;c++)H[a][c]+=x[a]*x[c]*w}});const s=solve(H,g);b=b.map((v,j)=>v+s[j]);if(Math.max(...s.map(Math.abs))<1e-10)break}
const inv=H.map((_,i)=>solve(H,H.map((_,j)=>i===j?1:0)));const se=inv.map((r,i)=>Math.sqrt(r[i]));let ll=0;X.forEach((x,i)=>{const p=F(x.reduce((s,v,j)=>s+v*b[j],0));ll+=Y[i]*Math.log(p)+(1-Y[i])*Math.log(1-p)});return{b,se,ll}}
function solve(A,y){const n=y.length,M=A.map((r,i)=>r.concat([y[i]]));for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(M[r][c])>Math.abs(M[p][c]))p=r;[M[c],M[p]]=[M[p],M[c]];for(let r=0;r<n;r++)if(r!==c){const f=M[r][c]/M[c][c];for(let j=c;j<=n;j++)M[r][j]-=f*M[c][j]}}return M.map((r,i)=>r[n]/r[i])}
const QUIZ={
q1:[{q:"In a binary choice model we model…",o:["Y's mean only","the probability that Y = 1","a count","a censored mean"],a:1,e:"Pᵢ = Pr(Y = 1 | X)."},
{q:"Spending on a house, zero for non-buyers, is…",o:["binary","censored","count","ordinal"],a:1,e:"Tobit."},
{q:"The number of doctor visits is best modelled by…",o:["LPM","Poisson","probit","Tobit"],a:1,e:"Count data."}],
q2:[{q:"In the LPM, E(Y|X) equals…",o:["X","Pᵢ, the probability Y = 1","1 − P","0"],a:1,e:"Bernoulli mean."},
{q:"var(uᵢ) in the LPM is…",o:["σ²","Pᵢ(1 − Pᵢ)","Pᵢ²","constant"],a:1,e:"Heteroscedastic."},
{q:"Home ownership LPM: probability at X = 12 is about…",o:["0.10","0.28","0.80","1.2"],a:1,e:"−0.9457 + 12(0.1021) = 0.2795."},
{q:"A key LPM problem is…",o:["fitted values can fall outside 0–1","OLS is impossible","no intercept","too many parameters"],a:0,e:"Six below 0 and six above 1 in the example."}],
q3:[{q:"The logit is…",o:["P","ln[P/(1 − P)]","P/(1 − P)","e^P"],a:1,e:"Log of the odds."},
{q:"If β₂ = 0.07862, the odds change by a factor of…",o:["0.079","1.0817","2.18","0.92"],a:1,e:"e^0.07862."},
{q:"∂P/∂X in a logit model is…",o:["β₂","β₂P(1 − P)","P","β₂/P"],a:1,e:"Largest at P = 0.5."},
{q:"With individual 0/1 data the logit is estimated by…",o:["OLS on ln(P/(1 − P))","maximum likelihood","ILS","2SLS"],a:1,e:"ln(1/0) is undefined."},
{q:"e^{2.3786} ≈ 10.79 means PSI students have…",o:["10.79 points more","about 10.8 times the odds of improving","10.79% more probability","none"],a:1,e:"Odds ratio."}],
q4:[{q:"Probit assumes the threshold Iᵢ* is…",o:["logistic","normal","uniform","Poisson"],a:1,e:"F is the standard normal CDF."},
{q:"A logit coefficient is roughly ___ times the probit one.",o:["0.25","1.81","3.14","1"],a:1,e:"≈ π/√3."},
{q:"Compared with the normal, the logistic has…",o:["thinner tails","fatter tails","no tails","the same variance"],a:1,e:"Variance π²/3."}],
q5:[{q:"OLS on only the uncensored observations is…",o:["unbiased","biased and inconsistent","efficient","BLUE"],a:1,e:"Use Tobit (ML)."},
{q:"In a Poisson model, var(Y) equals…",o:["μ²","μ","1","σ²"],a:1,e:"Equidispersion."},
{q:"If the variance exceeds the mean, use…",o:["probit","negative binomial","LPM","OLS"],a:1,e:"Overdispersion."}]};
const FLASH=[
[R`What is a qualitative response model?`,R`A model whose dependent variable is qualitative (binary, multinomial, ordered) or limited (censored, count).`,"1.1"],
[R`Four types of limited dependent variables.`,R`Binary, multinomial/ordered, censored, count.`,"1.1"],
[R`Define the LPM.`,R`\(\Y_i=\b1+\b2\X_i+\u_i\) with Y = 0/1; \(\E(\Y\mid\X)=P_i\).`,"2.1"],
[R`Why is E(Y|X) a probability in the LPM?`,R`\(\E(\Y)=0(1-P)+1(P)=P\).`,"2.1"],
[R`Problems with the LPM.`,R`Non-normal u; heteroscedastic u, var = P(1 − P); Ŷ outside 0–1; low R²; constant marginal effect.`,"2.2"],
[R`Variance of the LPM error.`,R`\(P_i(1-P_i)\).`,"2.2"],
[R`WLS weights in the LPM.`,R`\(w_i=\hat Y_i(1-\hat Y_i)\); divide by \(\sqrt{w_i}\).`,"2.2"],
[R`LPM home ownership result.`,R`\(\hat Y=-0.9457+0.1021X\); each $1000 raises the probability by ~0.10.`,"2.3"],
[R`Logistic distribution function.`,R`\(P=1/(1+e^{-Z})\), \(Z=\b1+\b2\X\).`,"3.1"],
[R`Define the odds ratio.`,R`\(P/(1-P)=e^{Z}\): probability of the event over probability of no event.`,"3.1"],
[R`Define the logit.`,R`\(L=\ln[P/(1-P)]=\b1+\b2\X\).`,"3.1"],
[R`Interpret a logit slope.`,R`Change in log-odds per unit X; \(e^{\b2}\) = factor change in odds.`,"3.1"],
[R`Marginal effect in logit.`,R`\(\b2P(1-P)\).`,"3.1"],
[R`GLOGIT weights.`,R`\(w_i=N_i\hat P_i(1-\hat P_i)\).`,"3.2"],
[R`Variance of the grouped logit error.`,R`\(1/[N_iP_i(1-P_i)]\).`,"3.2"],
[R`Odds change in the GLOGIT example.`,R`\(e^{0.07862}=1.0817\): about 8.17% per $1000.`,"3.2"],
[R`Why ML for individual logit data?`,R`ln(1/0) and ln(0/1) are undefined, so OLS on the logit is impossible.`,"3.3"],
[R`Logit log-likelihood.`,R`\(\sum[\Y_i\ln P_i+(1-\Y_i)\ln(1-P_i)]\).`,"3.3"],
[R`LR statistic.`,R`\(2(\ln L_{UR}-\ln L_R)\sim\chi^2_{k-1}\); replaces the F test.`,"3.3"],
[R`McFadden R².`,R`\(1-\ln L_{UR}/\ln L_R\).`,"3.3"],
[R`Count R².`,R`Number of correct predictions / total (predict 1 if \(\hat P\gt0.5\)).`,"3.3"],
[R`Perfect separation.`,R`A regressor perfectly separates 0s and 1s; ML estimates do not exist.`,"3.3"],
[R`PSI odds ratio.`,R`\(e^{2.3786}=10.79\).`,"3.4"],
[R`Probit derivation in one line.`,R`Own a house if index \(I=\b1+\b2X\) exceeds a normal threshold: \(P=F(I)\), F the standard normal CDF.`,"4.1"],
[R`Marginal effect in probit.`,R`\(f(\b1+\b2\X)\b2\), f the standard normal density.`,"4.1"],
[R`Logit vs probit coefficients.`,R`Logit ≈ 1.81 × probit (Amemiya: logit × 0.625 ≈ probit).`,"4.3"],
[R`LPM vs logit coefficients (Amemiya).`,R`\(\b{}^{LPM}\approx0.25\b{}^{logit}\); intercept + 0.5.`,"4.3"],
[R`Logit vs probit tails.`,R`Logistic has fatter tails (variance π²/3 vs 1).`,"4.3"],
[R`Define a censored sample.`,R`Regressors observed for all, the regressand only for some (e.g. buyers).`,"5.1"],
[R`Why is OLS bad for censored data?`,R`Biased and inconsistent, whether using only positive Y or all observations.`,"5.1"],
[R`Tobit estimation.`,R`ML combining a probit part (zero vs positive) and a normal regression part; or Heckman two-step.`,"5.1"],
[R`Poisson pmf, mean, variance.`,R`\(\mu^Ye^{-\mu}/Y!\); mean = variance = μ.`,"5.2"],
[R`Poisson mean function.`,R`\(\mu_i=e^{X_i\beta}\), keeping μ positive.`,"5.2"],
[R`Overdispersion.`,R`Variance > mean; use the negative binomial.`,"5.2"]];
const FIVE=[
[R`Explain the LPM and its problems.`,R`<ol><li>\(\Y=\b1+\b2X+\u\), Y = 0/1, \(\E(\Y|X)=P\).</li><li>Non-normal errors (two values).</li><li>Heteroscedasticity: var = P(1 − P); WLS.</li><li>Ŷ may fall outside 0–1 (6 below, 6 above in the example).</li><li>Low R²; constant marginal effect.</li></ol>`],
[R`Derive the logit model and list its features.`,R`<ol><li>\(P=1/(1+e^{-Z})\).</li><li>Odds \(P/(1-P)=e^Z\).</li><li>\(L=\ln[P/(1-P)]=\b1+\b2X\).</li><li>P in [0, 1], L unbounded; linear in log-odds.</li><li>\(e^{\b2}\) odds factor; \(\partial P/\partial X=\b2P(1-P)\).</li></ol>`],
[R`Estimation of the grouped logit.`,R`<ol><li>\(\hat P=n/N\), \(\hat L=\ln[\hat P/(1-\hat P)]\).</li><li>\(\var=1/[NP(1-P)]\).</li><li>Weight \(\sqrt{w}\), \(w=N\hat P(1-\hat P)\).</li><li>OLS of \(\sqrt w L\) on \(\sqrt w\), \(\sqrt wX\).</li><li>Example: −1.59474, 0.07862; odds +8.17% per $1000.</li></ol>`],
[R`Maximum likelihood estimation of the logit model.`,R`<ol><li>Bernoulli \(P^Y(1-P)^{1-Y}\).</li><li>\(\ln L=\sum[Y\ln P+(1-Y)\ln(1-P)]\).</li><li>Nonlinear first-order conditions; iterative (Newton–Raphson).</li><li>Large-sample Z tests.</li><li>LR test, McFadden R², count R².</li></ol>`],
[R`Interpret the logit results of the PSI study.`,R`<ol><li>L̂ = −13.02 + 2.83 GPA + 0.095 TUCE + 2.38 PSI.</li><li>GPA, PSI significant (Z ≈ 2.24); TUCE not.</li><li>PSI odds ratio 10.79.</li><li>LR = 15.40 > 7.81: jointly significant.</li><li>McFadden R² 0.374; count R² 26/32.</li></ol>`],
[R`Derive the probit model.`,R`<ol><li>Index \(I=\b1+\b2X\).</li><li>Owns if \(I\gt I^*\), \(I^*\sim N\).</li><li>\(P=F(I)\), standard normal CDF.</li><li>\(I=F^{-1}(P)\).</li><li>ML; marginal effect \(f(I)\b2\).</li></ol>`],
[R`Compare logit and probit.`,R`<ol><li>Both S-shaped, keep P in [0, 1].</li><li>Logistic vs normal; logistic fatter tails.</li><li>Logit ≈ 1.81 × probit (Amemiya 1.6).</li><li>Similar marginal effects and conclusions.</li><li>Logit: odds-ratio interpretation, simpler maths.</li></ol>`],
[R`Compare LPM, logit and probit.`,R`<ol><li>LPM: linear P, OLS/WLS, easy, but out-of-range and constant effect.</li><li>Logit: logistic CDF, odds ratios.</li><li>Probit: normal CDF, latent index.</li><li>Logit/probit: ML, nonlinear effects.</li><li>Amemiya conversions 0.25 and 1.81.</li></ol>`],
[R`Explain the Tobit model.`,R`<ol><li>Censored sample: Y observed only if positive.</li><li>\(Y=\b1+\b2X+u\) if RHS > 0, else 0.</li><li>OLS biased, inconsistent.</li><li>ML: probit part + regression part; Heckman two-step.</li><li>Affairs example: Tobit Z8 −2.27 vs OLS −0.71.</li></ol>`],
[R`Explain the Poisson regression model.`,R`<ol><li>Counts 0, 1, 2, …</li><li>\(f=\mu^Ye^{-\mu}/Y!\), mean = var = μ.</li><li>\(\mu=e^{X\beta}\).</li><li>ML; \(\b{j}\) proportional effect; IRR \(e^{\b{j}}\).</li><li>Falls: intervention −1.10 → 0.33×; overdispersion → negative binomial.</li></ol>`],
[R`Goodness of fit in binary models.`,R`<ol><li>Conventional R² is low and misleading.</li><li>Count R².</li><li>McFadden \(1-\ln L_{UR}/\ln L_R\).</li><li>LR test replaces F.</li><li>Signs and significance matter more than fit.</li></ol>`],
[R`Marginal effects in LPM, logit and probit.`,R`<ol><li>LPM: \(\b2\), constant.</li><li>Logit: \(\b2P(1-P)\).</li><li>Probit: \(\b2f(Z)\).</li><li>Largest at P = 0.5 for logit/probit.</li><li>GLOGIT X = 20: 0.0197.</li></ol>`]];
const TEN=[
[R`The linear probability model: specification, problems and remedies.`,R`<p><b>Definition.</b> OLS regression of a 0/1 variable on X; \(\E(\Y|\X)=P\).</p><p><b>Model.</b> \(\Y_i=\b1+\b2\X_i+\u_i\).</p><p><b>Derivation.</b> \(\E(\Y)=P\Rightarrow P=\b1+\b2X\). u takes two values; \(\var(\u)=P(1-P)\). WLS: divide by \(\sqrt{\hat Y(1-\hat Y)}\).</p><p><b>Assumptions.</b> E(u) = 0; 0 ≤ P ≤ 1.</p><p><b>Interpretation.</b> \(\b2\) = change in probability per unit X (constant).</p><p><b>Numerical illustration.</b> −0.9457 + 0.1021X; P(X = 12) = 0.28; 6 negative and 6 above 1; WLS −1.2456, 0.1196 after dropping 12.</p><p><b>Limitations.</b> Out-of-range predictions; constant effect; low R²; leads to logit/probit.</p>`],
[R`The logit model: derivation, estimation (grouped and individual), interpretation.`,R`<p><b>Definition.</b> Log of the odds linear in X.</p><p><b>Model.</b> \(P=1/(1+e^{-(\b1+\b2X)})\).</p><p><b>Derivation.</b> \(L=\ln\frac{P}{1-P}=\b1+\b2X\). Grouped: \(\var=1/[NP(1-P)]\), WLS with \(\sqrt w\). Individual: \(\ln L=\sum[Y\ln P+(1-Y)\ln(1-P)]\), iterative ML.</p><p><b>Assumptions.</b> Logistic CDF; independent observations; large n.</p><p><b>Interpretation.</b> \(e^{\b2}\) odds factor; \(\partial P/\partial X=\b2P(1-P)\).</p><p><b>Numerical illustration.</b> GLOGIT 0.07862 → odds +8.17%, P(20) ≈ 0.49. PSI study: PSI odds ratio 10.79, LR = 15.40, McFadden 0.374.</p><p><b>Limitations.</b> Large-sample inference; separation problems; IIA in multinomial extensions.</p>`],
[R`The probit model and its comparison with logit and LPM.`,R`<p><b>Definition.</b> Normal-CDF binary model from a latent index.</p><p><b>Model.</b> \(P=F(\b1+\b2X)\), \(I^*\sim N\).</p><p><b>Derivation.</b> \(P=\Pr(I^*\le I)=F(I)\); \(I=F^{-1}(P)\); ML; \(\partial P/\partial X=f(I)\b2\).</p><p><b>Assumptions.</b> Normal threshold; independence.</p><p><b>Interpretation.</b> Effects via the normal density; similar to logit.</p><p><b>Numerical illustration.</b> Probit −7.4523 + 1.6258 GPA + 0.0517 TUCE + 1.4263 PSI; 1.6258 × 1.81 = 2.94 vs logit 2.83.</p><p><b>Limitations.</b> No closed-form CDF; no odds-ratio interpretation; tails thinner than logit.</p>`],
[R`Censored and count data: Tobit and Poisson models.`,R`<p><b>Definition.</b> Tobit: censored Y. Poisson: counts.</p><p><b>Model.</b> \(Y=\max(0,\b1+\b2X+u)\); \(f(Y)=\mu^Ye^{-\mu}/Y!\), \(\mu=e^{X\beta}\).</p><p><b>Derivation.</b> Tobit likelihood: \(\prod_{Y=0}[1-F(X\beta/\sigma)]\prod_{Y>0}\frac1\sigma f((Y-X\beta)/\sigma)\). Poisson: \(\ln L=\sum[Y X\beta-e^{X\beta}-\ln Y!]\).</p><p><b>Assumptions.</b> Normal latent errors (Tobit); equidispersion (Poisson).</p><p><b>Interpretation.</b> Tobit β on latent Y*; Poisson β proportional effect.</p><p><b>Numerical illustration.</b> Affairs: Tobit −2.2732 vs OLS −0.7118 (Z8). Falls: e^{−1.10} = 0.33.</p><p><b>Limitations.</b> Tobit sensitive to normality/heteroscedasticity; Poisson overdispersion → negative binomial.</p>`],
[R`Maximum likelihood and goodness of fit in qualitative response models.`,R`<p><b>Definition.</b> ML chooses β to make observed outcomes most probable.</p><p><b>Model.</b> Binary Y with \(P=F(X\beta)\).</p><p><b>Derivation.</b> \(L=\prod P^Y(1-P)^{1-Y}\); score \(\sum(Y-P)\frac{f}{P(1-P)}X=0\); Newton–Raphson; covariance = inverse information.</p><p><b>Assumptions.</b> Correct F; independence; large n.</p><p><b>Interpretation.</b> Z tests; LR; McFadden; count R².</p><p><b>Numerical illustration.</b> PSI logit: ln L = −12.89; restricted ln L = −20.59; LR = 15.40; McFadden 0.374; count R² 0.8125.</p><p><b>Limitations.</b> Small-sample bias; separation; pseudo-R² not comparable to OLS R².</p>`]];
const NUMS=[
[R`LPM: \(\hat Y=-0.9457+0.1021X\). Probability at X = 12 and X = 22; comment.`,R`<ol><li>X = 12: 0.2795.</li><li>X = 22: −0.9457 + 2.2462 = 1.3005 > 1, impossible.</li><li>The LPM fails at high X.</li></ol>`],
[R`LPM WLS weight for a family with Ŷ = 0.2795.`,R`<ol><li>w = 0.2795 × 0.7205 = 0.2014.</li><li>√w = 0.4488; divide that observation by 0.4488.</li></ol>`],
[R`Logit: P = 0.8. Find the odds and the logit.`,R`<ol><li>Odds = 0.8/0.2 = 4.</li><li>L = ln 4 = 1.386.</li></ol>`],
[R`GLOGIT: β₁ = −1.59474, β₂ = 0.07862. Find P and ∂P/∂X at X = 20.`,R`<ol><li>L = −1.59474 + 1.5724 = −0.0223.</li><li>P = 1/(1 + e^{0.0223}) = 0.4944.</li><li>∂P/∂X = 0.07862 × 0.4944 × 0.5056 = 0.0197.</li></ol>`],
[R`GLOGIT weights: X = 6, N = 40, n = 8. Compute P̂, L̂, w, √w.`,R`<ol><li>P̂ = 0.20; odds 0.25; L̂ = ln 0.25 = −1.3863.</li><li>w = 40 × 0.2 × 0.8 = 6.40.</li><li>√w = 2.5298.</li></ol>`],
[R`Odds ratio and percentage change in odds for β = 0.07862 and β = 2.3786.`,R`<ol><li>e^{0.07862} = 1.0817 → +8.17%.</li><li>e^{2.3786} = 10.79 → +979%.</li></ol>`],
[R`PSI logit: probability of improvement for GPA = 3.5, TUCE = 25, PSI = 1.`,R`<ol><li>L = −13.0213 + 2.8261(3.5) + 0.0951(25) + 2.3786 = −13.0213 + 9.8914 + 2.3775 + 2.3786 = 1.6262.</li><li>P = 1/(1 + e^{−1.6262}) = 0.836.</li></ol>`],
[R`LR test: ln L_UR = −12.890, ln L_R = −20.592, 3 restrictions.`,R`<ol><li>LR = 2(−12.890 + 20.592) = 15.40.</li><li>χ²₀.₀₅(3) = 7.81 → reject: regressors jointly significant.</li><li>McFadden R² = 1 − 12.890/20.592 = 0.374.</li></ol>`],
[R`Convert the probit GPA coefficient 1.6258 to a logit-scale value (two rules).`,R`<ol><li>× 1.81 = 2.943.</li><li>× 1.6 (Amemiya) = 2.601.</li><li>Logit estimate 2.8261 lies between.</li></ol>`],
[R`Probit marginal effect: index I = 0.5, β = 1.6258.`,R`<ol><li>f(0.5) = 0.3521.</li><li>Effect = 0.3521 × 1.6258 = 0.572 per unit GPA.</li></ol>`],
[R`Poisson: μ = 1.5. Find P(Y = 0), P(Y = 1), P(Y = 2).`,R`<ol><li>e^{−1.5} = 0.2231.</li><li>P(1) = 1.5 × 0.2231 = 0.3347.</li><li>P(2) = 1.125 × 0.2231 = 0.2510.</li></ol>`],
[R`Poisson regression coefficient −1.100366 for the intervention dummy. Interpret.`,R`<ol><li>IRR = e^{−1.1004} = 0.333.</li><li>Expected falls are one-third as many: a 67% reduction.</li></ol>`]];
const CHECK=[["Nature",[["ld1-types","Types of limited dependent variables"]]],["LPM",[["ld2-model","Model"],["ld2-prob","Problems"],["ld2-ex","Home ownership example"]]],["Logit",[["ld3-der","Derivation and features"],["ld3-group","Grouped logit"],["ld3-ml","Maximum likelihood; LR, McFadden, count R²; separation"],["ld3-gpa","PSI example"]]],["Probit",[["ld4-der","Latent-variable derivation"],["ld4-ex","PSI probit"],["ld4-cmp","Logit vs probit"]]],["Tobit and Poisson",[["ld5-tobit","Tobit"],["ld5-pois","Poisson"]]],["Computer exercise",[["ld6","STATA"]]]];
UNITS.u7={quiz:QUIZ,flash:FLASH,five:FIVE,ten:TEN,nums:NUMS,check:CHECK,init(){{const sv=$("thSvg"),pdf=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI),cdf=z=>{const t=1/(1+0.2316419*Math.abs(z)),d=0.3989423*Math.exp(-z*z/2),p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p};
function run(){const x=+$("thX").value,I=-3+0.2*x,P=cdf(I);$("thXv").textContent=x;sv.innerHTML="";const Z=z=>20+(z+3.5)*320/7,Y1=v=>140-v*300;
let s=`M${Z(-3.5)},${Y1(0)}`;for(let z=-3.5;z<=Math.min(I,3.5);z+=0.05)s+=`L${Z(z)},${Y1(pdf(z))}`;s+=`L${Z(Math.min(I,3.5))},${Y1(0)}Z`;el("path",{d:s,fill:"#7b5cd6","fill-opacity":0.35},sv);
let c="";for(let z=-3.5;z<=3.5;z+=0.05)c+=(c?"L":"M")+Z(z)+","+Y1(pdf(z));el("path",{d:c,fill:"none",stroke:"#2f7de1","stroke-width":2.5},sv);el("line",{x1:Z(-3.5),y1:Y1(0),x2:Z(3.5),y2:Y1(0),stroke:"var(--mute)"},sv);
el("line",{x1:Z(I),y1:15,x2:Z(I),y2:Y1(0),stroke:"#e0453a","stroke-width":2.5},sv);txt(sv,Z(I),12,"I = "+fx(I,2).replace("-","−"),{"text-anchor":"middle","font-size":11,fill:"#e0453a"});txt(sv,22,156,"tipping points I* across households",{"font-size":11});
const X2=v=>20+v*320/30,Y2=p=>310-p*130;el("line",{x1:20,y1:310,x2:340,y2:310,stroke:"var(--mute)"},sv);let q="";for(let v=0;v<=30;v+=0.5)q+=(q?"L":"M")+X2(v)+","+Y2(cdf(-3+0.2*v));el("path",{d:q,fill:"none",stroke:"#7b5cd6","stroke-width":2.5},sv);el("circle",{cx:X2(x),cy:Y2(P),r:5,fill:"#e0453a"},sv);
txt(sv,22,174,"P(own) = Φ(I) against income: the probit S-curve",{"font-size":11});[0,10,20,30].forEach(v=>txt(sv,X2(v),325,v,{"text-anchor":"middle","font-size":10}));
$("thOut").innerHTML=`Income ${x}: index I = −3 + 0.2 × ${x} = <b>${fx(I,2).replace("-","−")}</b>. Share of households whose tipping point is below ${fx(I,2).replace("-","−")} = shaded area = <b>P(own) = ${fx(P,3)}</b>.<br>Marginal effect here: φ(I) × 0.2 = <b>${fx(pdf(I)*0.2,4)}</b> per unit of income: ${Math.abs(I)<0.8?"largest near the middle, where many households sit right at their tipping point.":"small out here, because few households are near their tipping point."}`}
$("thX").addEventListener("input",run);run()}
{const svg=$("lpmSvg"),f=frame(svg,[4,24],[-0.6,1.6],{xt:[5,10,15,20],yt:[0,0.5,1],xl:"income X ($000)",yl:"Y / probability",L:40});
[0,1].forEach(v=>el("line",{x1:f.sx(4),y1:f.sy(v),x2:f.sx(24),y2:f.sy(v),stroke:"var(--mute)","stroke-dasharray":"4 4"},svg));
HX.forEach((x,i)=>el("circle",{cx:f.sx(x+((i%3)-1)*0.15),cy:f.sy(HY[i]),r:4,fill:"#2f7de1",opacity:0.7},svg));const o=ols(HX.map(x=>[1,x]),HY);
el("line",{x1:f.sx(4),y1:f.sy(o.beta[0]+4*o.beta[1]),x2:f.sx(24),y2:f.sy(o.beta[0]+24*o.beta[1]),stroke:"#e0453a","stroke-width":3},svg);
const lo=HX.filter(x=>o.beta[0]+o.beta[1]*x<0).length,hi=HX.filter(x=>o.beta[0]+o.beta[1]*x>1).length;
$("lpmOut").innerHTML=`LPM: Ŷ = ${fx(o.beta[0])} + ${fx(o.beta[1])}X, R² = ${fx(o.R2)}. Fitted values below 0: <b>${lo}</b>, above 1: <b>${hi}</b>.<br>Logit/probit ML: every owner has X ≥ 16 and every non-owner X ≤ 14, so income separates the groups perfectly and the ML estimates do not exist (β₂ → ∞).`}
{function run(){const a=+$("lgA").value,b=+$("lgB").value,x=+$("lgX").value;$("lgAv").textContent=a.toFixed(1);$("lgBv").textContent=b.toFixed(2);$("lgXv").textContent=x;const svg=$("lgSvg"),f=frame(svg,[0,30],[0,1],{xt:[0,10,20,30],yt:[0,0.5,1],xl:"X",yl:"P",L:34});
let d="";for(let z=0;z<=30;z+=0.25)d+=(d?"L":"M")+f.sx(z)+","+f.sy(lgs(a+b*z));el("path",{d,fill:"none",stroke:"#8b5cf6","stroke-width":3},svg);const p=lgs(a+b*x);el("circle",{cx:f.sx(x),cy:f.sy(p),r:6,fill:"#e0453a"},svg);
$("lgOut").innerHTML=`L = ${fx(a+b*x,3)} · odds = ${fx(Math.exp(a+b*x),3)} · <b>P = ${fx(p,3)}</b> · ∂P/∂X = β₂P(1 − P) = <b>${fx(b*p*(1-p),4)}</b> · odds factor per unit X = e^β₂ = ${fx(Math.exp(b),4)}`}["lgA","lgB","lgX"].forEach(i=>$(i).addEventListener("input",run));run()}
$("glogTab").innerHTML="<tr><th>X</th><th>N</th><th>n</th><th>P̂</th><th>L̂</th><th>w</th></tr>"+GX.map((x,i)=>{const p=Gn[i]/GN[i];return`<tr><td>${x}</td><td>${GN[i]}</td><td>${Gn[i]}</td><td>${p.toFixed(4)}</td><td>${Math.log(p/(1-p)).toFixed(4)}</td><td>${(GN[i]*p*(1-p)).toFixed(2)}</td></tr>`}).join("");
{const rows=GX.map((x,i)=>{const p=Gn[i]/GN[i],w=Math.sqrt(GN[i]*p*(1-p));return[w,x*w,Math.log(p/(1-p))*w]});let A=0,B=0,C=0,u=0,v=0;rows.forEach(r=>{A+=r[0]*r[0];B+=r[0]*r[1];C+=r[1]*r[1];u+=r[0]*r[2];v+=r[1]*r[2]});const d=A*C-B*B,b1=(C*u-B*v)/d,b2=(A*v-B*u)/d;
let rss=0;rows.forEach(r=>rss+=(r[2]-b1*r[0]-b2*r[1])**2);const s2=rss/8,se1=Math.sqrt(s2*C/d),se2=Math.sqrt(s2*A/d);
function run(){const x=+$("glX").value;$("glXv").textContent=x;const p=lgs(b1+b2*x);$("glogOut").innerHTML=`L̂* = <b>${fx(b1,5)}</b>√w + <b>${fx(b2,5)}</b>X*, se (${fx(se1,5)}) (${fx(se2,5)})<br>Odds factor e^β₂ = ${fx(Math.exp(b2),4)} · At X = ${x}: P̂ = <b>${fx(p,4)}</b>, ∂P/∂X = ${fx(b2*p*(1-p),4)}<br><span class="muted">Computed from the unrounded P̂; the printed −1.59474 and 0.07862 differ slightly.</span>`}$("glX").addEventListener("input",run);run()}
$("gpaTab").innerHTML="<tr><th>#</th><th>GPA</th><th>TUCE</th><th>PSI</th><th>Grade</th></tr>"+GPA.map((r,i)=>`<tr><td>${i+1}</td><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("");
{const X=GPA.map(r=>[1,r[0],r[1],r[2]]),Y=GPA.map(r=>r[3]);const lg=binfit(X,Y,lgs,z=>lgs(z)*(1-lgs(z))),pb=binfit(X,Y,ncdf,nd);const p0=Y.reduce((a,b)=>a+b)/32,ll0=32*(p0*Math.log(p0)+(1-p0)*Math.log(1-p0));const nm=["Constant","GPA","TUCE","PSI"];
const cnt=m=>X.filter((x,i)=>((m===lg?lgs:ncdf)(x.reduce((s,v,j)=>s+v*m.b[j],0))>0.5)===(Y[i]===1)).length;
$("gpaOut").innerHTML="<table><tr><th class='l'></th><th>Logit β (se)</th><th>Probit β (se)</th></tr>"+nm.map((n,j)=>`<tr><td class='l'>${n}</td><td>${fx(lg.b[j])} (${fx(lg.se[j])})</td><td>${fx(pb.b[j])} (${fx(pb.se[j])})</td></tr>`).join("")+`<tr><td class='l'>ln L</td><td>${fx(lg.ll)}</td><td>${fx(pb.ll)}</td></tr><tr><td class='l'>LR (3 df)</td><td>${fx(2*(lg.ll-ll0),3)}</td><td>${fx(2*(pb.ll-ll0),3)}</td></tr><tr><td class='l'>McFadden R²</td><td>${fx(1-lg.ll/ll0)}</td><td>${fx(1-pb.ll/ll0)}</td></tr><tr><td class='l'>Count R²</td><td>${cnt(lg)}/32</td><td>${cnt(pb)}/32</td></tr></table>`;
function prob(){const g=+$("gG").value,t=+$("gT").value,p=$("gP").checked?1:0;$("gGv").textContent=g.toFixed(2);$("gTv").textContent=t;const x=[1,g,t,p];const zl=x.reduce((s,v,j)=>s+v*lg.b[j],0),zp=x.reduce((s,v,j)=>s+v*pb.b[j],0);
$("gpaProb").innerHTML=`Logit: P = <b>${fx(lgs(zl),3)}</b>, ∂P/∂GPA = ${fx(lg.b[1]*lgs(zl)*(1-lgs(zl)),3)} · Probit: P = <b>${fx(ncdf(zp),3)}</b>, ∂P/∂GPA = ${fx(pb.b[1]*nd(zp),3)}`}["gG","gT","gP"].forEach(i=>$(i).addEventListener("input",prob));prob()}
{const svg=$("lpSvg"),f=frame(svg,[-4,4],[0,1],{xt:[-4,-2,0,2,4],yt:[0,0.5,1],L:30});const s=Math.PI/Math.sqrt(3);let a="",b="";for(let z=-4;z<=4;z+=0.05){a+=(a?"L":"M")+f.sx(z)+","+f.sy(lgs(z*s));b+=(b?"L":"M")+f.sx(z)+","+f.sy(ncdf(z))}
el("path",{d:a,fill:"none",stroke:"#8b5cf6","stroke-width":3},svg);el("path",{d:b,fill:"none",stroke:"#ef7d00","stroke-width":3,"stroke-dasharray":"6 4"},svg)}
{function run(){const m=+$("pmu").value;$("pmuv").textContent=m.toFixed(1);const svg=$("poisSvg"),K=15,ps=[];let p=Math.exp(-m);for(let k=0;k<=K;k++){ps.push(p);p=p*m/(k+1)}const mx=Math.max(...ps)*1.15,f=frame(svg,[-0.6,K+0.6],[0,mx],{L:36});
ps.forEach((v,k)=>{el("rect",{x:f.sx(k-0.35),y:f.sy(v),width:f.sx(0.7)-f.sx(0),height:f.sy(0)-f.sy(v),fill:"#ef7d00",rx:2},svg);if(k%2===0)txt(svg,f.sx(k),f.H-10,String(k),{"text-anchor":"middle","font-size":12})});
$("poisOut").innerHTML=`P(0) = ${fx(ps[0])}, P(1) = ${fx(ps[1])}, P(2) = ${fx(ps[2])} · mean = variance = ${m.toFixed(1)}`}$("pmu").addEventListener("input",run);run()}
}};
})();
