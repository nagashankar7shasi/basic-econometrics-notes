(()=>{
const QUIZ={
q1:[
{q:"Econometrics differs from mathematical economics mainly because it…",o:["uses equations","introduces a random disturbance and gives numerical values to parameters","ignores theory","uses only time series"],a:1,e:"It measures relationships with data and builds in randomness through u."},
{q:"Data on the same 500 households observed in 2015, 2018 and 2021 are…",o:["cross-section","time series","panel data","dummy data"],a:2,e:"The same units followed over time is a panel."},
{q:"Aggregation bias arises because…",o:["samples are small","summing individuals, commodities or periods can distort coefficient estimates","the error term is normal","dummies are used"],a:1,e:"Aggregating over units, goods, time or space can bias the estimates."},
{q:"A null hypothesis typically states…",o:["a strong relationship","no relationship","a causal effect","a large R²"],a:1,e:"H₀ is the 'no relationship' statement we try to reject."}],
q2:[
{q:"In the 60-family population, E(Y | X = 80) equals…",o:["55","65","75","80"],a:1,e:"(55+60+65+70+75)/5 = 325/5 = 65."},
{q:"The PRF is…",o:["the line through the sample points","the locus of conditional means of Y given X","the residual sum of squares","always non-linear"],a:1,e:"It joins E(Y|Xᵢ) for each X."},
{q:"Which is linear in parameters?",o:["Y = β₁ + β₂²X","Y = β₁ + β₂X³","Y = β₁ + X^β₂","Y = β₁/β₂ + X"],a:1,e:"β₂ appears to the first power. X³ is fine."},
{q:"The residual ûᵢ is…",o:["Yᵢ − E(Y|Xᵢ)","Yᵢ − Ŷᵢ","Ŷᵢ − Ȳ","β̂₂ − β₂"],a:1,e:"Actual minus fitted, the sample counterpart of uᵢ."}],
q3:[
{q:"OLS chooses β̂₁ and β̂₂ to minimise…",o:["Σûᵢ","Σ|ûᵢ|","Σûᵢ²","Σŷᵢ²"],a:2,e:"The residual sum of squares."},
{q:"With Σxy = 16 800 and Σx² = 33 000, β̂₂ is…",o:["0.4268","0.5091","1.964","24.45"],a:1,e:"16800/33000 = 0.5091."},
{q:"Which is NOT a numerical property of OLS?",o:["Σû = 0","line passes through (X̄, Ȳ)","Σû·X = 0","E(û²) = 0"],a:3,e:"The others follow from the normal equations."},
{q:"If Ȳ = 111, X̄ = 170 and β̂₂ = 0.5091, β̂₁ is…",o:["24.45","86.5","111","0.51"],a:0,e:"111 − 0.5091×170 = 24.45."}],
q4:[
{q:"Homoscedasticity means…",o:["E(u) = 0","var(uᵢ|Xᵢ) = σ² for all i","cov(uᵢ, uⱼ) = 0","u is normal"],a:1,e:"Equal spread at every X."},
{q:"E(u|X) = 0 implies…",o:["cov(X, u) = 0","var(u) = 0","X is fixed","n > k"],a:0,e:"A zero conditional mean implies zero covariance, by iterated expectations."},
{q:"Why must the X values vary?",o:["to make R² high","otherwise Σx² = 0 and β̂₂ cannot be computed","for normality","for unbiasedness of σ̂²"],a:1,e:"The formula divides by Σx²."},
{q:"Assumption 3, E(u|X) = 0, also implies…",o:["no autocorrelation","no specification bias","constant variance","normal errors"],a:1,e:"Omitted systematic factors would shift the mean of u."}],
q5:[
{q:"β̂₂ = Σkᵢ Yᵢ with kᵢ = xᵢ/Σx². This shows β̂₂ is…",o:["unbiased","linear","efficient","consistent"],a:1,e:"A weighted sum of the Y's."},
{q:"var(β̂₂) equals…",o:["σ²/n","σ²/Σx²","σ²ΣX²/nΣx²","σ²(1 − r²)"],a:1,e:"Derived from Σkᵢ² = 1/Σx²."},
{q:"σ̂² = RSS/(n−2) because…",o:["it is ML","two parameters are estimated, so E(RSS) = (n−2)σ²","n is small","of normality"],a:1,e:"That divisor makes σ̂² unbiased."},
{q:"'Best' in BLUE means…",o:["highest R²","minimum variance among linear unbiased estimators","unbiased","consistent"],a:1,e:"The Gauss–Markov minimum-variance property."}],
q6:[
{q:"(β̂₂ − β₂)/se(β̂₂) follows…",o:["N(0,1)","t with n−2 df","χ² with n df","F(1, n)"],a:1,e:"σ is replaced by σ̂, which gives Student's t."},
{q:"95% CI for β₂ with β̂₂ = 0.5091, se = 0.0357, t = 2.306:",o:["0.4268 to 0.5914","0.45 to 0.55","0.30 to 0.70","0.4733 to 0.5449"],a:0,e:"0.5091 ± 0.0823."},
{q:"A Type I error is…",o:["accepting a false H₀","rejecting a true H₀","a wrong sign","a low R²"],a:1,e:"Its probability is α."},
{q:"t = −0.8071 with 53 df at 5% (two-tail). Decision?",o:["Reject H₀","Do not reject H₀","Need an F-test","Cannot say"],a:1,e:"|t| is below 2.006."}],
q7:[
{q:"r² = ESS/TSS. If RSS = 337.27 and TSS = 8890, r² =",o:["0.0379","0.9621","0.5091","0.9809"],a:1,e:"1 − 337.27/8890."},
{q:"In simple regression, F for H₀: β₂ = 0 equals…",o:["t","t²","√t","1/t"],a:1,e:"t² = F with (1, n−2) df."},
{q:"An interval for an individual Y₀ is wider than one for E(Y|X₀) because…",o:["n is larger","it adds the variance σ² of the new error u₀","X₀ = X̄","it uses F"],a:1,e:"The individual variance has an extra 1·σ²."},
{q:"The lack-of-fit test, if rejected, tells you…",o:["the correct nonlinear form","only that a linear fit is inadequate","that errors are normal","that R² is low"],a:1,e:"It gives evidence against linearity only."}],
q8:[
{q:"In ln Y = α + β₂ ln X, β₂ is…",o:["a slope in units","an elasticity","a growth rate","a semi-elasticity"],a:1,e:"d ln Y / d ln X."},
{q:"ln EXSₜ = 7.789 + 0.00743t. The compound quarterly growth rate is about…",o:["0.743%","0.746%","7.43%","2.97%"],a:1,e:"e^0.00743 − 1 = 0.00746."},
{q:"Multiplying X by 1000 makes its slope…",o:["×1000","÷1000","unchanged","zero"],a:1,e:"The slope scales by w₁/w₂."},
{q:"In the reciprocal model CM = 81.79 + 27273(1/PGNP), as PGNP → ∞, CM →",o:["0","about 82","27 273","∞"],a:1,e:"The asymptote is β₁."},
{q:"Regression through the origin: σ̂² uses df…",o:["n","n−1","n−2","n−3"],a:1,e:"Only one parameter is estimated."}],
q9:[
{q:"β₂ in Y = β₁ + β₂X₂ + β₃X₃ + u measures…",o:["total effect of X₂","effect of X₂ holding X₃ constant","effect of X₃","the mean of Y"],a:1,e:"A partial (net) effect."},
{q:"var(β̂₂) in the 3-variable model is σ²/[Σx₂²(1 − r₂₃²)]. As r₂₃ → 1…",o:["it falls","it explodes","it is unchanged","it equals σ²"],a:1,e:"Collinearity inflates the variance."},
{q:"Adjusted R² with R² = 0.7077, n = 64, k = 3:",o:["0.6981","0.7077","0.7171","0.5"],a:0,e:"1 − 0.2923×63/61."},
{q:"The ML estimator of σ² is…",o:["RSS/(n−2)","RSS/n (biased in small samples)","RSS/(n−k)","ESS/n"],a:1,e:"It divides by n."},
{q:"Cobb–Douglas β₂ = 1.4988, β₃ = 0.4899. Returns to scale are…",o:["constant","decreasing","increasing","undefined"],a:2,e:"The sum is 1.99, which is greater than 1."}],
q10:[
{q:"Overall F with R² = 0.7077, n = 64, k = 3 is about…",o:["7.4","73.8","113","202.9"],a:1,e:"(0.7077/2)/(0.2923/61)."},
{q:"The Chow test needs…",o:["equal error variance in both subperiods","a known break point and independent errors (as well)","both of these","neither"],a:2,e:"It assumes equal σ², independent errors and a known break."},
{q:"RSS_R = 23 248.30 and RSS_UR = 11 790.25, k = 2, df = 22. The Chow F is…",o:["2.0","10.69","5.73","22"],a:1,e:"(11458.05/2)/(11790.25/22)."},
{q:"An incremental F-test asks whether…",o:["all β = 0","an added regressor significantly raises ESS (R²)","errors are normal","β₁ = 0"],a:1,e:"It tests the marginal contribution of the new variable."}],
q11:[
{q:"A variable with 4 categories plus an intercept needs how many dummies?",o:["4","3","2","1"],a:1,e:"m − 1 = 3, to avoid the trap."},
{q:"In Y = β₁ + β₂D + u (D = 1 male), β₂ is…",o:["mean male wage","mean female wage","male − female mean difference","total wage"],a:2,e:"The differential intercept."},
{q:"In ln Y = … + β₃D, the percentage effect of D is…",o:["100β₃","100(e^β₃ − 1)","e^β₃","β₃/100"],a:1,e:"Exact semilog interpretation."},
{q:"D·X in a regression allows…",o:["different intercepts only","different slopes","perfect collinearity","no constant"],a:1,e:"It is the differential slope."},
{q:"An advantage of the dummy approach over the Chow test is…",o:["it needs two regressions","it shows whether the intercept, the slope or both differ","it needs no data","it ignores df"],a:1,e:"It pinpoints the source of the change."}]
};

const FLASH=[
[R`Define econometrics.`,R`The measurement of economic relationships: economic theory, mathematical economics and statistics combined to give numerical values to the parameters of economic relationships, with a random disturbance included.`,"1.1"],
[R`Economic model vs econometric model.`,R`An economic model is an exact theoretical relationship. An econometric model adds a functional form, a disturbance term and a probability specification so that it can be estimated from data.`,"1.1"],
[R`What three things does an econometric model contain?`,R`(i) Equations with observed variables and disturbances; (ii) a statement about the errors in the observed variables; (iii) the probability distribution of the disturbances.`,"1.2"],
[R`What is aggregation bias?`,R`Bias in the estimated coefficients that comes from using aggregated data (sums over individuals, commodities, time or space) in place of micro relationships.`,"1.3"],
[R`List the types of data.`,R`Cross-section, time series, panel (pooled/longitudinal) and dummy (qualitative) data.`,"1.3"],
[R`Steps of a regression analysis.`,R`Problem → variables → data → specification → choice of method → fitting → validation and criticism → use for the problem.`,"1.4"],
[R`Define the PRF.`,R`The locus of the conditional means of Y for fixed X: \(\E(\Y\mid\X_i)=\b1+\b2\X_i\).`,"2.5"],
[R`PRF vs SRF.`,R`The PRF \(\E(\Y\mid\X)=\b1+\b2\X\) is unknown and comes from the population. The SRF \(\Yh=\bh1+\bh2\X\) is estimated from a sample and changes from sample to sample.`,"2.9"],
[R`Sources of the error term.`,R`Randomness in human behaviour, many omitted variables, measurement error in Y (and vague theory, unavailable data, parsimony).`,"2.8"],
[R`What does "linear" mean in regression?`,R`Linear in the parameters: each β appears to the first power and is not multiplied or divided by another parameter. The variables may enter non-linearly.`,"4"],
[R`State the OLS normal equations.`,R`\(\sum\Y=n\bh1+\bh2\sum\X\); \(\sum\X\Y=\bh1\sum\X+\bh2\sum\X^2\).`,"3.2"],
[R`Formula for β̂₂ and β̂₁.`,R`\(\bh2=\sum\x\y/\sum\x^2\), \(\bh1=\Yb-\bh2\Xb\).`,"3.2"],
[R`Two numerical properties of the OLS line.`,R`It passes through \((\Xb,\Yb)\); \(\sum\uh_i=0\) (also \(\sum\uh\X=0\), \(\sum\uh\Yh=0\), and the mean of \(\Yh\) is \(\Yb\)).`,"3.4"],
[R`What is homoscedasticity?`,R`Constant conditional variance of the error: \(\var(\u_i\mid\X_i)=\sig^2\) for all i.`,"4"],
[R`What is no autocorrelation?`,R`\(\cov(\u_i,\u_j)=0\) for \(i\ne j\): the disturbances are uncorrelated with each other.`,"4"],
[R`State the Gauss–Markov theorem.`,R`Under the CLRM assumptions, the OLS estimators have the minimum variance among all linear unbiased estimators: they are BLUE.`,"5.1"],
[R`What is an efficient estimator?`,R`An unbiased estimator with the least variance.`,"5.1"],
[R`var(β̂₂) and se(β̂₂).`,R`\(\var(\bh2)=\sig^2/\sum\x^2\); \(\se=\sig/\sqrt{\sum\x^2}\), with \(\sig\) estimated by \(\sigh\).`,"5.4"],
[R`Why is σ̂² = Σû²/(n−2)?`,R`Because \(\E\sum\uh^2=(n-2)\sig^2\). Two df are lost by estimating two parameters, so this divisor makes it unbiased.`,"5.5"],
[R`Unbiasedness vs consistency.`,R`Unbiased: the mean over repeated samples of a fixed size equals the true value. Consistent: the estimator approaches the true value as n grows.`,"5.7"],
[R`Define a confidence interval for β₂.`,R`\(\bh2\pm t_{\alpha/2,n-2}\se(\bh2)\). In repeated sampling, \(100(1-\alpha)\%\) of such intervals contain the true \(\b2\).`,"6.3"],
[R`Type I and Type II errors.`,R`Type I: rejecting a true H₀ (probability α). Type II: not rejecting a false H₀.`,"6.5"],
[R`What is a p-value?`,R`The exact significance level: the lowest α at which H₀ can be rejected.`,"6.5"],
[R`Define r².`,R`\(r^2=\text{ESS}/\text{TSS}=1-\text{RSS}/\text{TSS}\), the share of the variation in Y explained by the regression. \(0\le r^2\le1\).`,"7.2"],
[R`TSS, ESS and RSS in words.`,R`TSS: variation of Y around Ȳ. ESS: distance of the fitted line from Ȳ. RSS: variation of Y around the fitted line.`,"7.1"],
[R`Relation of t and F in simple regression.`,R`\(t^2_{n-2}=F_{1,n-2}\): both tests of \(\b2=0\) give the same result.`,"7.5"],
[R`What are MSReg and MSE?`,R`MSReg = ESS/1, the average explained variation. MSE = RSS/(n−2), the average squared error (= \(\sigh^2\)).`,"7.4"],
[R`Mean vs individual prediction.`,R`Mean: predicts \(\E(\Y\mid\X_0)\), with variance \(\sig^2[1/n+(\X_0-\Xb)^2/\sum\x^2]\). Individual: predicts \(\Y_0\), with an extra \(\sig^2\) added, so a wider interval.`,"7.7"],
[R`Regression through the origin: two differences.`,R`It uses raw (not mean-corrected) sums of squares and products; df for \(\hat\sigma^2\) is n−1, not n−2 (and raw r² is used).`,"8.1"],
[R`Effect of multiplying Y by c.`,R`All coefficients (intercept too) and their standard errors are multiplied by c. The t and r² are unchanged.`,"8.2"],
[R`Advantage of standardised regression.`,R`The intercept is 0; the coefficients are comparable across regressors (in standard-deviation units), so a larger one means a larger relative contribution.`,"8.3"],
[R`Interpret β₂ in a log-log model.`,R`The elasticity of Y with respect to X (constant), i.e. the % change in Y per 1% change in X.`,"8.4a"],
[R`Instantaneous vs compound growth.`,R`Instantaneous = \(100\,\bh2\) from \(\ln\Y=\b1+\b2t\). Compound = \(100[\text{antilog}(\bh2)-1]\).`,"8.4b"],
[R`Define a partial regression coefficient.`,R`The change in mean Y per unit change in one regressor, holding the other regressors constant (its net or direct effect).`,"9.1"],
[R`R² vs adjusted R².`,R`R² never falls when regressors are added. \(\bar R^2=1-(1-R^2)\frac{n-1}{n-k}\) adjusts for df, can fall, and can be negative.`,"9.6"],
[R`Large-sample properties of ML estimators.`,R`Asymptotically unbiased, consistent, asymptotically efficient and asymptotically normal.`,"9.9"],
[R`What is the Chow test?`,R`An F-test of structural stability: it compares the restricted (pooled) RSS with the sum of the subsample RSS values.`,"10.5"],
[R`What is a dummy variable?`,R`A 0/1 variable marking the absence or presence of an attribute (also called indicator, binary, categorical or qualitative variable).`,"11.1"],
[R`What is the dummy variable trap?`,R`Perfect collinearity from including a dummy for every category as well as an intercept. Avoid it with m−1 dummies, or drop the intercept.`,"11.3"],
[R`What is the base (benchmark) category?`,R`The category with D = 0 everywhere. The intercept gives its mean, and the dummy coefficients are differences from it.`,"11.3"],
[R`What is an ANCOVA model?`,R`A regression with both quantitative regressors (covariates) and qualitative (dummy) regressors.`,"11.4"],
[R`Differential intercept vs differential slope.`,R`The coefficient on D shifts the intercept. The coefficient on D·X shifts the slope.`,"11.8"]
];

const FIVE=[
[R`Explain the components and aims of an econometric model.`,R`<ol><li><b>Equations</b> derived from the economic model, containing observed variables and disturbances.</li><li><b>A statement about errors</b> in the observed values of the variables.</li><li><b>A probability distribution</b> for the disturbances, e.g. \(\u\sim N(0,\sig^2)\).</li><li><b>Aim 1, formulation and specification:</b> it differs from the economic model through the functional form and the stochastic structure.</li><li><b>Aim 2, estimation and testing:</b> numerical values for the parameters, and selection of a suitable model.</li><li><b>Aim 3, use:</b> forecasting and policy formulation.</li></ol>`],
[R`Distinguish the PRF and the SRF. Why is the error term included?`,R`<ol><li>PRF: \(\E(\Y\mid\X_i)=\b1+\b2\X_i\), the locus of conditional means, with fixed unknown parameters.</li><li>Stochastic PRF: \(\Y_i=\b1+\b2\X_i+\u_i\), where \(\u_i=\Y_i-\E(\Y\mid\X_i)\).</li><li>SRF: \(\Yh_i=\bh1+\bh2\X_i\), estimated from one sample, and \(\uh_i\) estimates \(\u_i\).</li><li>Different samples give different SRFs, so the estimators have sampling distributions.</li><li>u is included for: randomness in behaviour, omitted variables, measurement error, vague theory, parsimony.</li></ol>`],
[R`State the numerical properties of the OLS regression line.`,R`<ol><li>It passes through \((\Xb,\Yb)\), since \(\bh1=\Yb-\bh2\Xb\).</li><li>\(\bar{\Yh}=\Yb\).</li><li>\(\sum\uh_i=0\), from the first normal equation.</li><li>\(\sum\uh_i\X_i=0\), from the second normal equation.</li><li>\(\sum\uh_i\Yh_i=0\), since \(\bh1\sum\uh+\bh2\sum\uh\X=0\).</li><li>These hold in every sample, whatever the assumptions.</li></ol>`],
[R`Explain the assumptions of the CLRM.`,R`<ol><li>Linear in parameters.</li><li>X fixed in repeated samples, or \(\cov(\X,\u)=0\).</li><li>\(\E(\u_i\mid\X_i)=0\), so no specification bias.</li><li>Homoscedasticity: \(\var(\u_i)=\sig^2\).</li><li>No autocorrelation: \(\cov(\u_i,\u_j)=0\).</li><li>n greater than the number of parameters.</li><li>Variability in X, no dominant outliers.</li><li>(Multiple regression) no exact collinearity, correct specification. With normality added, it becomes the CNLRM used for t and F.</li></ol>`],
[R`Prove that β̂₂ is unbiased and derive its variance.`,R`<ol><li>\(\bh2=\sum k_i\Y_i\), \(k_i=\x_i/\sum\x^2\); \(\sum k=0\), \(\sum k\X=1\), \(\sum k^2=1/\sum\x^2\).</li><li>Substitute the model: \(\bh2=\b2+\sum k_i\u_i\).</li><li>\(\E(\bh2)=\b2\) since \(\E(\u_i)=0\) and the \(k_i\) are fixed.</li><li>\(\var(\bh2)=\E(\sum k\u)^2=\sum k^2\E(\u^2)+\text{cross terms}\).</li><li>Homoscedasticity and no autocorrelation give \(\var(\bh2)=\sig^2/\sum\x^2\).</li></ol>`],
[R`Explain the ANOVA approach to testing H₀: β₂ = 0.`,R`<ol><li>TSS = ESS + RSS, with df (n−1) = 1 + (n−2).</li><li>MSReg = ESS/1, MSE = RSS/(n−2).</li><li>\(\E(\text{MSReg})=\sig^2+\b2^2\sum\x^2\), \(\E(\text{MSE})=\sig^2\).</li><li>Under H₀ both estimate σ², so \(F=\text{MSReg}/\text{MSE}\sim F_{1,n-2}\).</li><li>Large F → reject H₀. Example: 8552.73/42.159 = 202.87 → significant. And \(F=t^2\).</li></ol>`],
[R`Regression through the origin: when, how and its pitfalls.`,R`<ol><li>Used when theory implies a zero intercept: proportional cost–output, money–inflation, the CAPM characteristic line.</li><li>\(\tilde\beta_2=\sum\X\Y/\sum\X^2\), \(\var=\sig^2/\sum\X^2\), \(\tilde\sigma^2=\sum\tilde u^2/(n-1)\).</li><li>It uses raw sums, not mean-corrected ones.</li><li>\(\sum\tilde u\ne0\) in general, the conventional r² can be negative, so raw r² is used and is not comparable.</li><li>If the true intercept is not zero the slope is biased. Remedy: keep the intercept and test it; drop it only if it is insignificant or theory demands.</li></ol>`],
[R`Explain the log-lin model for growth rates.`,R`<ol><li>\(\Y_t=\Y_0(1+r)^t\).</li><li>Take logs: \(\ln\Y_t=\ln\Y_0+t\ln(1+r)=\b1+\b2t\).</li><li>\(\b2=d\ln\Y/dt\) is the relative change in Y per period.</li><li>\(100\b2\) is the instantaneous growth rate; the compound rate is \(e^{\b2}-1\).</li><li>Example: 0.00743 → 0.743% instantaneous, 0.746% compound per quarter.</li></ol>`],
[R`R² and adjusted R²: why adjust?`,R`<ol><li>\(R^2=\text{ESS}/\text{TSS}\) never decreases when regressors are added.</li><li>So it rewards adding irrelevant variables.</li><li>\(\bar R^2=1-\frac{\text{RSS}/(n-k)}{\text{TSS}/(n-1)}=1-(1-R^2)\frac{n-1}{n-k}\).</li><li>\(\bar R^2\le R^2\); it can fall, and it can be negative.</li><li>Compare models only with the same n and the same Y. Example: 0.7077 → 0.6981.</li></ol>`],
[R`Explain the Chow test.`,R`<ol><li>Purpose: test parameter stability across two periods or samples.</li><li>Assumptions: equal error variances, independent errors, normality, known break point.</li><li>RSS_R from the pooled regression (df n₁+n₂−k).</li><li>RSS_UR = RSS₁ + RSS₂ (df n₁+n₂−2k).</li><li>\(F=\frac{(RSS_R-RSS_{UR})/k}{RSS_{UR}/(n_1+n_2-2k)}\). Reject stability if F exceeds the critical value. Savings example: F = 10.69. Limitation: it does not say whether the intercept or the slope changed.</li></ol>`],
[R`What is the dummy variable trap? How is it avoided?`,R`<ol><li>With m categories, a dummy for each of them plus an intercept makes the dummies sum to 1 = the intercept column.</li><li>That is perfect multicollinearity, so \((X'X)^{-1}\) does not exist.</li><li>Rule: use m−1 dummies; the omitted one is the base category.</li><li>The intercept is then the base mean, and the dummy coefficients are differential intercepts.</li><li>Alternative: use all m dummies and no intercept, so each coefficient is a group mean (e.g. 1891.899 D₁ + 1366.267 D₂).</li></ol>`],
[R`Dummy-variable alternative to the Chow test and its advantages.`,R`<ol><li>Pool the data; \(\Y=\al1+\al2\D+\b1\X+\b2(\D\X)+u\).</li><li>\(\al2\) is the differential intercept and \(\b2\) the differential slope.</li><li>A single regression tests coincident, parallel, concurrent and dissimilar lines.</li><li>It pinpoints whether the intercept, the slope or both changed; the Chow test cannot.</li><li>Pooling gains df. Savings: \(\ah2=152.48\) (t = 4.61), \(\hat\beta_2=-0.0655\) (t = −4.10), both significant.</li></ol>`]
];
const TEN=[
[R`Derive the OLS estimators of the two-variable regression model and state their numerical properties.`,R`
<p><b>Definition.</b> OLS chooses the estimates that minimise the residual sum of squares.</p>
<p><b>Model.</b> PRF \(\Y_i=\b1+\b2\X_i+\u_i\); SRF \(\Y_i=\bh1+\bh2\X_i+\uh_i\).</p>
<p><b>Derivation.</b> Minimise \(\sum\uh^2=\sum(\Y-\bh1-\bh2\X)^2\).
\[\frac{\partial}{\partial\bh1}:-2\textstyle\sum(\Y-\bh1-\bh2\X)=0,\qquad \frac{\partial}{\partial\bh2}:-2\sum(\Y-\bh1-\bh2\X)\X=0\]
Normal equations: \(\sum\Y=n\bh1+\bh2\sum\X\) and \(\sum\X\Y=\bh1\sum\X+\bh2\sum\X^2\). From the first, \(\bh1=\Yb-\bh2\Xb\). Substitute into the second:
\[\bh2=\frac{\sum\X\Y-n\Xb\Yb}{\sum\X^2-n\Xb^2}=\frac{\sum\x\y}{\sum\x^2}\]
using \(\sum\x\y=\sum\X\Y-n\Xb\Yb\) and \(\sum\x^2=\sum\X^2-n\Xb^2\). Second-order condition: the Hessian determinant \(4n\sum\x^2>0\), so this is a minimum.</p>
<p><b>Assumptions needed.</b> For the computation: n ≥ 2 and variability in X (\(\sum\x^2\ne0\)). For the statistical properties: the CLRM assumptions.</p>
<p><b>Numerical properties.</b> The line passes through \((\Xb,\Yb)\); \(\sum\uh=0\); \(\bar{\Yh}=\Yb\); \(\sum\uh\X=0\); \(\sum\uh\Yh=0\).</p>
<p><b>Interpretation.</b> \(\bh2\) is the change in mean Y per unit of X; \(\bh1\) is the mean Y at X = 0.</p>
<p><b>Numerical illustration.</b> Consumption–income: \(\sum\x\y=16800\), \(\sum\x^2=33000\), \(\Xb=170\), \(\Yb=111\). So \(\bh2=0.5091\) and \(\bh1=24.4545\): the MPC is about 0.51.</p>
<p><b>Limitations.</b> OLS is sensitive to outliers (squaring magnifies large residuals); it gives a line even when the true relationship is nonlinear; its desirable statistical properties depend on the CLRM assumptions.</p>`],
[R`State and prove the Gauss–Markov theorem.`,R`
<p><b>Statement.</b> Under the CLRM assumptions, the OLS estimators are BLUE: linear, unbiased, and with minimum variance among linear unbiased estimators.</p>
<p><b>Model.</b> \(\Y_i=\b1+\b2\X_i+\u_i\), with \(\E(\u)=0\), \(\var(\u)=\sig^2\), \(\cov(\u_i,\u_j)=0\), X fixed.</p>
<p><b>(i) Linearity.</b> \(\bh2=\sum k_i\Y_i\), \(k_i=\x_i/\sum\x^2\), with \(\sum k=0\), \(\sum k\X=1\), \(\sum k^2=1/\sum\x^2\).</p>
<p><b>(ii) Unbiasedness.</b> \(\bh2=\b2+\sum k\u\Rightarrow\E(\bh2)=\b2\).</p>
<p><b>(iii) Variance.</b> \(\var(\bh2)=\sig^2\sum k^2=\sig^2/\sum\x^2\) (uses homoscedasticity and no autocorrelation).</p>
<p><b>(iv) Minimum variance.</b> Take any \(\bs2=\sum w_i\Y_i\). Unbiasedness requires \(\sum w=0\) and \(\sum w\X=1\). Then
\[\var(\bs2)=\sig^2\textstyle\sum w^2=\sig^2\sum k^2+\sig^2\sum(w-k)^2+2\sig^2\sum k(w-k).\]
The cross term \(=\sum kw-\sum k^2=\frac{1}{\sum\x^2}-\frac{1}{\sum\x^2}=0\). So \(\var(\bs2)=\var(\bh2)+\sig^2\sum(w-k)^2\ge\var(\bh2)\), with equality only if \(w=k\). ∎</p>
<p><b>Interpretation.</b> No other linear unbiased rule estimates β₂ more precisely.</p>
<p><b>Numerical illustration.</b> Consumption data: \(\var(\bh2)=42.159/33000=0.0013\), se = 0.0357. Any other linear unbiased estimator would have a larger se.</p>
<p><b>Limitations.</b> No normality is needed, but the theorem fails under heteroscedasticity or autocorrelation (OLS stays unbiased but is no longer best). It compares only <em>linear unbiased</em> estimators, so a biased estimator could have a lower mean squared error. It is a finite-sample property under fixed X.</p>`],
[R`Explain hypothesis testing and interval estimation in the two-variable model.`,R`
<p><b>Definition.</b> Interval estimation gives a range likely to contain β₂; hypothesis testing decides whether data are consistent with a stated value.</p>
<p><b>Model.</b> CNLRM: \(\u\sim N(0,\sig^2)\) i.i.d., so \(\bh2\sim N(\b2,\sig^2/\sum\x^2)\).</p>
<p><b>Derivation.</b> \(Z=(\bh2-\b2)/(\sig/\sqrt{\sum\x^2})\sim N(0,1)\). With \((n-2)\sigh^2/\sig^2\sim\chi^2_{n-2}\), independent of \(\bh2\):
\[t=\frac{\bh2-\b2}{\se(\bh2)}\sim t_{n-2}.\]
\(\Pr[-t_{\alpha/2}\le t\le t_{\alpha/2}]=1-\alpha\Rightarrow\) CI: \(\bh2\pm t_{\alpha/2}\se(\bh2)\). Testing: reject \(H_0:\b2=\beta^*\) if \(|t|>t_{\alpha/2}\), or if β* lies outside the CI.</p>
<p><b>Assumptions.</b> The CLRM plus normality (or a large n).</p>
<p><b>Interpretation.</b> 95% of such intervals contain β₂ in repeated sampling. α is the probability of a Type I error, and the p-value is the exact significance level.</p>
<p><b>Numerical illustration.</b> \(\bh2=0.5091\), se 0.0357, df 8, \(t_{0.025}=2.306\). CI: 0.4268 to 0.5914. \(H_0:\b2=0.3\): t = 5.86, reject. \(H_0:\b2=0\): t = 14.26, reject. ANOVA F = 202.87 = t² (rounded).</p>
<p><b>Limitations.</b> It depends on normality in small samples. "Accept" means only "not rejected". Statistical significance is not the same as economic importance. The choice of α is arbitrary.</p>`],
[R`Derive the OLS estimators of the three-variable model, interpret the partial regression coefficients, and explain R² and adjusted R².`,R`
<p><b>Definition.</b> Multiple regression: Y depends on two or more regressors; each slope is a partial (net) effect.</p>
<p><b>Model.</b> \(\Y_i=\b1+\b2\X_{2i}+\b3\X_{3i}+\u_i\).</p>
<p><b>Derivation.</b> Minimise \(\sum\uh^2\). Three normal equations; the first gives \(\bh1=\Yb-\bh2\Xb_2-\bh3\Xb_3\). In deviations:
\[\textstyle\sum\y\x_2=\bh2\sum\x_2^2+\bh3\sum\x_2\x_3,\quad \sum\y\x_3=\bh2\sum\x_2\x_3+\bh3\sum\x_3^2\]
\[\bh2=\frac{\sum\y\x_2\sum\x_3^2-\sum\y\x_3\sum\x_2\x_3}{\sum\x_2^2\sum\x_3^2-(\sum\x_2\x_3)^2},\qquad \var(\bh2)=\frac{\sig^2}{\sum\x_2^2(1-r_{23}^2)}\]
In matrix form, \(\bvh=(X'X)^{-1}X'y\), \(\var(\bvh)=\sig^2(X'X)^{-1}\), \(\sigh^2=\text{RSS}/(n-3)\).</p>
<p><b>Assumptions.</b> The CLRM assumptions plus no exact collinearity and no specification bias.</p>
<p><b>Interpretation.</b> \(\b2\) is the change in E(Y) per unit of X₂, holding X₃ constant. \(R^2=(\bh2\sum\y\x_2+\bh3\sum\y\x_3)/\sum\y^2\); \(\bar R^2=1-(1-R^2)(n-1)/(n-k)\) penalises extra regressors.</p>
<p><b>Numerical illustration.</b> \(\widehat{\text{CM}}=263.6416-0.0056\,\text{PGNP}-2.2316\,\text{FLR}\), R² = 0.7077, \(\bar R^2\) = 0.6981, F = 73.83. A 1-point rise in female literacy cuts child mortality by about 2.2 per 1000, holding income fixed. CM on PGNP alone gives −0.0114: omitting FLR biases the income effect.</p>
<p><b>Limitations.</b> Multicollinearity inflates the variances; R² rises mechanically with more regressors; partial effects are valid only if the model is correctly specified.</p>`],
[R`Explain the use of dummy variables in regression: ANOVA and ANCOVA models, the dummy trap, and the dummy alternative to the Chow test.`,R`
<p><b>Definition.</b> A dummy takes the value 1 if an attribute is present and 0 otherwise; it brings qualitative factors (gender, region, policy period, season) into a regression.</p>
<p><b>Model.</b> ANOVA: \(\Y=\b1+\b2\D+\u\). ANCOVA: \(\Y=\b1+\b2\D+\beta\X+\u\). Interactive: \(\Y=\al1+\al2\D+\b1\X+\b2\D\X+u\).</p>
<p><b>Derivation.</b> \(\E(\Y\mid\D=0)=\b1\) and \(\E(\Y\mid\D=1)=\b1+\b2\), so \(\b2\) is the difference in means. OLS gives \(\bh2=\bar Y_1-\bar Y_0\), \(\bh1=\bar Y_0\). In ANCOVA, the lines \(\b1+\beta\X\) and \((\b1+\b2)+\beta\X\) are parallel. With D·X, the slopes differ by \(\b2\).</p>
<p><b>Assumptions.</b> The CLRM assumptions; m−1 dummies for m categories (otherwise D₁+D₂ = 1 = the intercept column, i.e. perfect collinearity); the error variance is the same across groups.</p>
<p><b>Interpretation.</b> The intercept is the base category's mean; dummy coefficients are differential intercepts; interaction coefficients are differential slopes. In a log model, a dummy's % effect is \(100(e^{\b3}-1)\).</p>
<p><b>Numerical illustration.</b> Wages (n = 49): \(\Yh=1518.696+568.227\D\) (t = 3.378), a significant gender gap of about 568. Adding experience: \(\Yh=1366.267+525.632\D+19.807\X\), a gap of 526 at equal experience. U.S. savings: \(\Yh=1.0161+152.4786\D+0.0803\X-0.0655\D\X\); both differentials are significant, so the post-1982 regression differs in both intercept and slope.</p>
<p><b>Limitations.</b> Too many dummies use up df; the dummy trap; equal error variance across groups is assumed; results depend on the choice of base when interpreting.</p>`]
];

const NUMS=[
[R`Consumption–income data: \(n=10\), \(\sum\X=1700\), \(\sum\Y=1110\), \(\sum\x\y=16800\), \(\sum\x^2=33000\). Find \(\bh1,\bh2\) and interpret.`,R`<ol><li>\(\Xb=170\), \(\Yb=111\).</li><li>\(\bh2=16800/33000=0.5091\).</li><li>\(\bh1=111-0.5091(170)=24.4545\).</li><li>\(\Yh=24.4545+0.5091\X\): each extra dollar of income raises mean consumption by about 51 cents (MPC ≈ 0.51).</li></ol>`],
[R`Same data, with \(\sum\uh^2=337.27\) and \(\sum\X^2=322000\). Find \(\sigh^2\), \(\se(\bh2)\) and \(\se(\bh1)\).`,R`<ol><li>\(\sigh^2=337.27/(10-2)=42.159\).</li><li>\(\var(\bh2)=42.159/33000=0.0012775\); \(\se=0.0357\).</li><li>\(\var(\bh1)=42.159\times322000/(10\times33000)=41.137\); \(\se=6.4138\).</li></ol>`],
[R`Construct 95% confidence intervals for \(\b1\) and \(\b2\) (\(t_{0.025,8}=2.306\)).`,R`<ol><li>\(\b2\): \(0.5091\pm2.306(0.0357)=0.5091\pm0.0823\) → 0.4268 to 0.5914.</li><li>\(\b1\): \(24.4545\pm2.306(6.4138)=24.4545\pm14.790\) → 9.6643 to 39.2448.</li><li>Neither interval contains 0.</li></ol>`],
[R`Test \(H_0:\b2=0.3\) and \(H_0:\b2=0\) at 5%.`,R`<ol><li>\(t=(0.5091-0.3)/0.0357=5.86\) > 2.306 → reject H₀: the MPC is not 0.3.</li><li>\(t=0.5091/0.0357=14.26\) > 2.306 → reject: income is significant.</li></ol>`],
[R`Given \(\sum\y^2=8890\) and RSS = 337.27, construct the ANOVA table, compute r² and F, and verify \(F=t^2\).`,R`<ol><li>ESS = 8890 − 337.27 = 8552.73 (df 1); RSS df 8; TSS df 9.</li><li>MSReg = 8552.73; MSE = 42.159.</li><li>F = 8552.73/42.159 = 202.87 > \(F_{0.01}(1,8)\) = 11.26 → reject \(\b2=0\).</li><li>r² = 8552.73/8890 = 0.9621; r = 0.9809.</li><li>t² = 14.24² ≈ 202.8 ≈ F (rounding).</li></ol>`],
[R`Predict mean consumption and an individual family's consumption at \(\X_0=100\), with 95% intervals.`,R`<ol><li>\(\Yh_0=24.4545+0.5091(100)=75.3645\).</li><li>Mean: \(\var=42.159[1/10+(100-170)^2/33000]=42.159(0.1+0.14848)=10.4759\); se = 3.2366.</li><li>CI: \(75.3645\pm2.306(3.2366)\) → 67.9010 to 82.8381.</li><li>Individual: \(\var=42.159(1+0.24848)=52.6349\); se = 7.2550.</li><li>CI: \(75.3645\pm2.306(7.2550)\) → 58.6345 to 92.0945, which is wider.</li></ol>`],
[R`Food expenditure in India (n = 55): \(\bh2=0.4368\), \(\se=0.0783\), \(\bh1=94.2087\), \(\se=50.8563\). Test \(\b2=0\) and \(\b2=0.5\), and find a 95% CI for \(\b2\) (\(t_{0.025,53}\approx2.006\)).`,R`<ol><li>\(t=0.4368/0.0783=5.577\) → reject \(\b2=0\).</li><li>\(t=(0.4368-0.5)/0.0783=-0.807\); |t| < 2.006 → do not reject \(\b2=0.5\).</li><li>CI: \(0.4368\pm2.006(0.0783)=0.4368\pm0.1571\) → 0.2797 to 0.5939 (it contains 0.5, which agrees).</li><li>The intercept's t = 1.8524 is not significant at 5% (p ≈ 0.07).</li></ol>`],
[R`Lin-log Engel curve: \(\widehat{\text{FoodExp}}=-1283.912+257.27\ln\text{TotalExp}\). Interpret. By how much does food spending change if total expenditure rises by 10%?`,R`<ol><li>In a lin-log model, \(\Delta\Y=\b2(\Delta\X/\X)\).</li><li>A 1% rise (0.01) → \(0.01\times257.27=2.57\) rupees.</li><li>A 10% rise (0.10) → \(0.10\times257.27=25.73\) rupees (approximately, for small changes).</li></ol>`],
[R`Growth: \(\widehat{\ln\text{EXS}}_t=7.7890+0.00743t\) (quarterly). Find the instantaneous and compound quarterly growth rates, and the approximate annual rate.`,R`<ol><li>Instantaneous = 100 × 0.00743 = 0.743% per quarter.</li><li>Compound: \(e^{0.00743}-1=0.00746\) → 0.746% per quarter.</li><li>Annual ≈ 4 × 0.743 = 2.97%.</li><li>EXS at t = 0: \(e^{7.7890}\approx2413\) (billions of dollars).</li></ol>`],
[R`Child mortality: R² = 0.7077, n = 64, k = 3. Find \(\bar R^2\) and the overall F. Is the regression significant at 5% (\(F_{2,61}\approx3.15\))?`,R`<ol><li>\(\bar R^2=1-(1-0.7077)\frac{63}{61}=1-0.2923(1.0328)=0.6981\).</li><li>\(F=\frac{0.7077/2}{0.2923/61}=\frac{0.35385}{0.004792}=73.8\).</li><li>73.8 ≫ 3.15 → reject \(H_0:\b2=\b3=0\).</li></ol>`],
[R`CM on PGNP alone gives r² = 0.1662; adding FLR gives R² = 0.7077 (n = 64). Test the incremental contribution of FLR.`,R`<ol><li>\(F=\frac{(0.7077-0.1662)/1}{(1-0.7077)/(64-3)}=\frac{0.5415}{0.004792}=113.0\).</li><li>The critical \(F_{1,61}\) is about 4.0 at 5% → FLR adds significantly.</li><li>Check: \(t_{\text{FLR}}^2=(-10.6293)^2=112.98\).</li></ol>`],
[R`Chow test: U.S. savings 1970–1981 (n₁ = 12, RSS₁ = 1785.032), 1982–1995 (n₂ = 14, RSS₂ = 10005.22), pooled RSS = 23248.30, k = 2. Test for structural change at 1% (\(F_{2,22}\approx5.72\)).`,R`<ol><li>\(\text{RSS}_{UR}=1785.032+10005.22=11790.252\), df = 12 + 14 − 4 = 22.</li><li>Numerator: \((23248.30-11790.252)/2=5729.024\).</li><li>Denominator: \(11790.252/22=535.921\).</li><li>F = 10.69 > 5.72 → reject parameter stability.</li></ol>`],
[R`Wage–gender data: \(\sum\Y=89190\), \(\sum\D\Y=54260\), \(\sum\D=26\), N = 49. Find \(\bh1\) and \(\bh2\) of \(\Y=\b1+\b2\D+\u\) and interpret.`,R`<ol><li>\(\sum\D^2=\sum\D=26\).</li><li>\(\bh2=\frac{54260-26(89190)/49}{26-26^2/49}=\frac{6934.69}{12.2041}=568.23\).</li><li>\(\bh1=\Yb-\bh2\bar D=1820.20-568.23(0.5306)=1518.70\).</li><li>Check: male mean = 54260/26 = 2086.92; female mean = 34930/23 = 1518.70; difference = 568.23.</li><li>Women (base) average 1518.70; men earn about 568.23 more.</li></ol>`],
[R`Cobb–Douglas (Taiwan agriculture): \(\widehat{\ln Y}=-3.3384+1.4988\ln X_2+0.4899\ln X_3\), se (0.5398) (0.1020), df = 12. Interpret, test each elasticity at 5% (\(t_{0.025,12}=2.179\)), and state the returns to scale.`,R`<ol><li>Labour elasticity is 1.4988: +1% labour → +1.5% output, holding capital fixed.</li><li>Capital elasticity is 0.4899: +1% capital → +0.49% output, holding labour fixed.</li><li>\(t_2=1.4988/0.5398=2.777\) and \(t_3=0.4899/0.1020=4.803\); both exceed 2.179 → significant.</li><li>Returns to scale: 1.4988 + 0.4899 = 1.9887 > 1 → increasing returns.</li></ol>`],
[R`Regression through the origin (mutual fund vs market, n = 10): \(\sum\X\Y=11344.28\), \(\sum\X^2=10408.44\), \(\sum\Y^2=15801.41\), \(\sum\tilde u^2=3437.15\). Find \(\tilde\beta_2\), its se, the t ratio and the raw r².`,R`<ol><li>\(\tilde\beta_2=11344.28/10408.44=1.0899\).</li><li>\(\tilde\sigma^2=3437.15/(10-1)=381.91\).</li><li>\(\se=\sqrt{381.91/10408.44}=\sqrt{0.03669}=0.1916\).</li><li>t = 1.0899/0.1916 = 5.69 → significant.</li><li>Raw \(r^2=11344.28^2/(10408.44\times15801.41)=0.7825\).</li></ol>`],
[R`Log-linear dummy: in \(\ln\Y=\b1+\b2\X+\b3\D\), \(\bh3=-0.25\). What is the percentage difference between the two groups? And for the marital-status wage regression, find each group's mean wage.`,R`<ol><li>% effect = \(100(e^{-0.25}-1)=-22.1\%\), not −25%.</li><li>Marital/region: base (unmarried, not South) = 8.8148.</li><li>Married = 8.8148 + 1.0997 = 9.9145.</li><li>South = 8.8148 − 1.6729 = 7.1419.</li><li>Married and South = 8.8148 + 1.0997 − 1.6729 = 8.2416 (in the additive model).</li></ol>`]
];

const CHECK=[
["Section 1 · Basics",[["s1-def","Role of econometrics; economic vs econometric, mathematical vs statistical models"],["s1-model","Components and aims of an econometric model"],["s1-data","Types of data; aggregation bias"],["s1-steps","Steps in regression analysis"],["s1-hyp","Research proposal and constructing hypotheses"]]],
["Section 2 · PRF",[["s2-meaning","Meaning and objectives of regression"],["s2-cond","Conditional distributions and means"],["s2-line","PRF; meaning of linearity"],["s2-u","Stochastic error; E(u|X) = 0"],["s2-why","Sources of the error term"],["s2-srf","SRF, estimators, residuals"]]],
["Section 3 · OLS",[["s3-deriv","Derivation of the OLS estimators and normal equations"],["s3-num","Worked example: consumption–income; food in India"],["s3-props","Numerical properties of the OLS line"]]],
["Section 4 · CLRM",[["s4-why","Why assumptions matter"],["s4-a1","Linear in parameters"],["s4-a2","X independent of u"],["s4-a3","Zero mean"],["s4-a4","Homoscedasticity and normality"],["s4-a5","No autocorrelation"],["s4-other","n > k, variability of X, specification"]]],
["Section 5 · BLUE",[["s5-gm","Gauss–Markov theorem"],["s5-unb","Linearity and unbiasedness proofs"],["s5-var","Variances, standard errors, covariance"],["s5-sig","Unbiased estimator of σ²"],["s5-best","Minimum-variance proof"]]],
["Section 6 · Inference",[["s6-dist","Sampling distribution and the t statistic"],["s6-ci","Confidence intervals"],["s6-test","Hypothesis testing: CI and significance approaches, errors, p-value"],["s6-ex","Worked tests"]]],
["Section 7 · Fit and prediction",[["s7-decomp","TSS = ESS + RSS"],["s7-r2","r² and its interpretation"],["s7-r","Correlation coefficient"],["s7-anova","ANOVA F-test, expected mean squares"],["s7-tf","t versus F"],["s7-lof","Lack-of-fit F-test"],["s7-pred","Mean and individual prediction"]]],
["Section 8 · Extensions",[["s8-origin","Regression through the origin"],["s8-scale","Scale and units of measurement"],["s8-std","Standardised variables"],["s8-loglog","Log-log (elasticity)"],["s8-loglin","Log-lin (growth)"],["s8-linlog","Lin-log"],["s8-recip","Reciprocal and log-reciprocal"]]],
["Section 9 · Multiple regression",[["s9-mean","Meaning of partial coefficients"],["s9-ass","Assumptions"],["s9-est","Three-variable OLS and variances"],["s9-mat","Matrix form"],["s9-prop","Properties"],["s9-r2","R² and adjusted R²"],["s9-cm","Child mortality example"],["s9-cd","Cobb–Douglas"],["s9-ml","Maximum likelihood, pseudo-R², LR test"]]],
["Section 10 · Tests",[["s10-t","Individual t-tests"],["s10-F","Overall F-test"],["s10-FR","F and R² relation"],["s10-inc","Incremental contribution"],["s10-chow","Chow test"]]],
["Section 11 · Dummies",[["s11-nat","Nature and uses of dummy variables"],["s11-anova","ANOVA model: gender wage gap"],["s11-trap","Dummy variable trap; base category"],["s11-ancova","ANCOVA"],["s11-many","Several qualitative variables; seasonal dummies"],["s11-log","Dummies in log-linear models"],["s11-chow","Dummy alternative to the Chow test"],["s11-int","Interaction effects"]]],
["Exam bank",[["ex2","2-mark cards"],["ex5","5-mark answers"],["ex10","10-mark answers"],["exN","Numericals"]]]
];
/* ---------- data ---------- */
const POP={80:[55,60,65,70,75],100:[65,70,74,80,85,88],120:[79,84,90,94,98],140:[80,93,95,103,108,113,115],160:[102,107,110,116,118,125],180:[110,115,120,130,135,140],200:[120,136,140,144,145],220:[135,137,140,152,157,160,162],240:[137,145,155,165,175,189],260:[150,152,175,178,180,185,191]};
const CX=[80,100,120,140,160,180,200,220,240,260],CY=[70,65,90,95,110,115,120,140,155,150];
const CMD=[[128,37,1870,6.66],[142,50,8640,7.17],[204,22,130,6.15],[104,62,350,6.6],[202,16,310,7],[287,31,230,7],[197,65,570,6.25],[41,66,1620,3.91],[96,76,2050,3.81],[312,11,190,6.7],[209,26,200,6.44],[77,88,2090,4.2],[170,45,670,6.19],[142,22,900,5.43],[240,29,300,5.89],[262,22,230,6.5],[241,11,120,5.89],[215,12,140,6.25],[55,55,290,2.36],[246,9,330,7.1],[75,87,1180,3.93],[191,31,1010,7.1],[129,55,900,5.99],[182,19,300,7],[24,93,1730,3.5],[37,88,1730,3.46],[165,31,1150,7.41],[103,35,780,5.66],[94,77,1160,4.21],[67,85,1300,4.82],[96,80,1270,5],[143,78,930,5],[148,30,580,5.27],[83,85,690,4.74],[98,69,660,5.21],[223,33,200,8.49],[161,43,420,6.5],[240,19,450,6.5],[118,47,1080,6.12],[312,21,280,6.5],[269,17,290,6.19],[12,79,4430,1.69],[189,35,270,5.05],[52,83,270,3.25],[126,58,560,6.16],[79,43,1340,7.17],[12,81,4240,1.8],[61,88,670,3.52],[167,29,240,4.75],[168,28,410,6.09],[135,65,430,4.1],[28,95,4370,2.86],[107,87,3020,6.66],[121,41,1310,4.88],[72,63,1420,7.28],[115,62,1470,3.89],[128,49,420,8.12],[186,45,300,6.9],[27,63,19830,5.23],[47,85,3630,4.1],[152,84,420,5.79],[178,45,220,6.09],[224,23,530,6.5],[142,67,560,7.2]];
const WY=[1345, 2435, 1715, 1461, 1639, 1345, 1602, 1144, 1566, 1496, 1234, 1345, 1345, 3389, 1839, 981, 1345, 1566, 1187, 1345, 1345, 2167, 1402, 2115, 2218, 3575, 1972, 1234, 1926, 2165, 2365, 1345, 1839, 2613, 2533, 1602, 1839, 2218, 1529, 1461, 3307, 3833, 1839, 1461, 1433, 2115, 1839, 1288, 1288];
const WD=[0, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 0];
const WXg=[[2,3,20,17,9,5,14],[18,23,5,2,15,18,5],[4,15,10,15,12,1,3],[4,9,4,11,5,10,15],[3,3,1,1,14,10,13],[8,14,10,1,14,22,9],[6,16,2,2,3,3,4]];
const WX=[];for(let c=0;c<7;c++)for(let r=0;r<7;r++)WX.push(WXg[r][c]);
UNITS.u1={quiz:QUIZ,flash:FLASH,five:FIVE,ten:TEN,nums:NUMS,check:CHECK,init(){{const sv=$("xuSvg");let sd=[];const gs=()=>{let u=0;while(!u)u=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*Math.random())};for(let i=0;i<60;i++)sd.push([gs(),gs()]);
function run(){const r=+$("xuR").value;$("xuRv").textContent=r.toFixed(1);sv.innerHTML="";const X=sd.map(s=>10+3*s[0]),U=sd.map(s=>4*(r*s[0]+Math.sqrt(1-r*r)*s[1])),Y=X.map((x,i)=>10+0.5*x+U[i]);
const o=ols(X.map(x=>[1,x]),Y);let cxu=0;const mx=X.reduce((a,b)=>a+b)/60,mu=U.reduce((a,b)=>a+b)/60;X.forEach((x,i)=>cxu+=(x-mx)*(U[i]-mu));cxu/=59;
const L=(x0,y0,w,h,xr,yr)=>({x:v=>x0+(v-xr[0])/(xr[1]-xr[0])*w,y:v=>y0+h-(v-yr[0])/(yr[1]-yr[0])*h});
const A=L(10,15,155,150,[1,19],[-12,12]);[[mx,19,0,12,"#1f9d55"],[1,mx,-12,0,"#1f9d55"],[1,mx,0,12,"#e0453a"],[mx,19,-12,0,"#e0453a"]].forEach(([a,b,c,d,col])=>el("rect",{x:A.x(a),y:A.y(d),width:A.x(b)-A.x(a),height:A.y(c)-A.y(d),fill:col,"fill-opacity":0.08},sv));
el("line",{x1:A.x(1),y1:A.y(0),x2:A.x(19),y2:A.y(0),stroke:"var(--mute)"},sv);X.forEach((x,i)=>el("circle",{cx:A.x(x),cy:A.y(Math.max(-12,Math.min(12,U[i]))),r:2.6,fill:"#e0453a"},sv));txt(sv,12,12,"X (across) vs u (up)",{"font-size":11});
const B=L(195,15,155,150,[1,19],[0,30]);X.forEach((x,i)=>el("circle",{cx:B.x(x),cy:B.y(Math.max(0,Math.min(30,Y[i]))),r:2.6,fill:"#2f7de1"},sv));el("line",{x1:B.x(2),y1:B.y(11),x2:B.x(18),y2:B.y(19),stroke:"#1f9d55","stroke-width":2,"stroke-dasharray":"5 4"},sv);el("line",{x1:B.x(2),y1:B.y(o.beta[0]+o.beta[1]*2),x2:B.x(18),y2:B.y(o.beta[0]+o.beta[1]*18),stroke:"#e0453a","stroke-width":2.5},sv);txt(sv,197,12,"Y vs X: true vs OLS",{"font-size":11});
$("xuOut").innerHTML=`Covariance of X and u in this sample: <b>${fx(cxu,2).replace("-","−")}</b>. OLS slope: <b>${o.beta[1].toFixed(3)}</b> vs true 0.5.<br>${Math.abs(r)<0.05?"No link between X and u: the OLS line sits on the true line (apart from random noise).":r>0?"Positive link: high X comes with high u (green quadrants fill up), so OLS adds u’s push to X’s effect: slope <b>too steep</b> (upward bias).":"Negative link: high X comes with low u (red quadrants fill up), so OLS subtracts u’s pull from X’s effect: slope <b>too flat</b> (downward bias)."} Expected bias = cov(X, u)/var(X) = ${fx(r*4*3/9,3).replace("-","−")}.`}
$("xuR").addEventListener("input",run);run()}
{const gss=()=>{let u=0;while(!u)u=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*Math.random())};
const hst=(sv,vals,lo,hi,x0,w,y0,h,col,nb=40)=>{const b=new Array(nb).fill(0);vals.forEach(v=>{const k=Math.floor((v-lo)/(hi-lo)*nb);if(k>=0&&k<nb)b[k]++});const mx=Math.max(...b,1);b.forEach((c,k)=>el("rect",{x:x0+k*w/nb,y:y0-c/mx*h,width:w/nb-1,height:c/mx*h,fill:col,"fill-opacity":0.75},sv))};
const line=(sv,pts,col,wd)=>{let p="";pts.forEach(([x,y],i)=>p+=(i?"L":"M")+x.toFixed(1)+","+y.toFixed(1));el("path",{d:p,fill:"none",stroke:col,"stroke-width":wd||2},sv)};
{const sv=$("ptSvg");let k="s";const cm=CMD.map(r=>r[0]),fl=CMD.map(r=>r[1]),pg=CMD.map(r=>r[2]);const res=(y,x)=>{const o=ols(x.map(v=>[1,v]),y);return y.map((v,i)=>v-o.beta[0]-o.beta[1]*x[i])};
function run(){sv.innerHTML="";let xs,ys,xl,yl;if(k==="s"){xs=pg;ys=cm;xl="PGNP";yl="CM"}else{xs=res(pg,fl);ys=res(cm,fl);xl="PGNP not explained by FLR";yl="CM not explained by FLR"}
const o=ols(xs.map(v=>[1,v]),ys),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),X=v=>40+(v-x0)/(x1-x0)*300,Y=v=>200-(v-y0)/(y1-y0)*180;
el("line",{x1:40,y1:200,x2:345,y2:200,stroke:"var(--mute)"},sv);el("line",{x1:40,y1:15,x2:40,y2:200,stroke:"var(--mute)"},sv);xs.forEach((v,i)=>el("circle",{cx:X(v),cy:Y(ys[i]),r:3,fill:"#2f7de1","fill-opacity":0.7},sv));
el("line",{x1:X(x0),y1:Y(o.beta[0]+o.beta[1]*x0),x2:X(x1),y2:Y(o.beta[0]+o.beta[1]*x1),stroke:"#e0453a","stroke-width":2.5},sv);txt(sv,345,216,xl,{"text-anchor":"end","font-size":11});txt(sv,44,12,yl,{"font-size":11});
$("ptOut").innerHTML=k==="s"?`Simple slope: <b>${o.beta[1].toFixed(4).replace("-","−")}</b> per dollar. But richer countries also tend to have more literate women (correlation 0.27), so PGNP gets credit for part of literacy’s effect.`:`After removing what female literacy explains from both CM and PGNP, the slope is <b>${o.beta[1].toFixed(4).replace("-","−")}</b>: exactly the multiple-regression coefficient (−0.0056). This is the income effect with literacy held constant: about half the simple slope.`}
document.querySelectorAll("#ptK button").forEach(b=>b.addEventListener("click",()=>{k=b.dataset.k;document.querySelectorAll("#ptK button").forEach(x=>x.classList.toggle("on",x===b));run()}));run()}
{const sv=$("adSvg"),y=CMD.map(r=>r[0]);let extra=[],hist=[];
function run(){const rows=CMD.map((r,i)=>[1,r[2],r[1]].concat(extra.map(c=>c[i]))),o=ols(rows,y);hist[extra.length]=[o.R2,o.aR2];sv.innerHTML="";const n=hist.length,X=i=>50+i*Math.min(40,290/Math.max(1,n-1)),Y=v=>180-(v-0.6)/0.2*160;
el("line",{x1:40,y1:180,x2:345,y2:180,stroke:"var(--mute)"},sv);[0.6,0.65,0.7,0.75,0.8].forEach(v=>{txt(sv,36,Y(v)+4,v.toFixed(2),{"text-anchor":"end","font-size":10});el("line",{x1:40,y1:Y(v),x2:345,y2:Y(v),stroke:"var(--mute)","stroke-opacity":0.25},sv)});
line(sv,hist.map((h,i)=>[X(i),Y(h[0])]),"#2f7de1",2.5);line(sv,hist.map((h,i)=>[X(i),Y(h[1])]),"#e0453a",2.5);hist.forEach((h,i)=>{el("circle",{cx:X(i),cy:Y(h[0]),r:3.5,fill:"#2f7de1"},sv);el("circle",{cx:X(i),cy:Y(h[1]),r:3.5,fill:"#e0453a"},sv);txt(sv,X(i),196,i,{"text-anchor":"middle","font-size":10})});
txt(sv,44,14,"blue: R²   red: adjusted R²   (x-axis: junk variables added)",{"font-size":11});
$("adOut").innerHTML=`Junk variables: <b>${extra.length}</b> · R² = <b>${o.R2.toFixed(4)}</b> · adjusted R² = <b>${o.aR2.toFixed(4)}</b> (start: 0.7077 and 0.6981).<br>${extra.length?"R² crept up even though the new columns are pure noise. Adjusted R² usually drops, because each extra variable costs a degree of freedom: 1 − (1 − R²)(n − 1)/(n − k).":"Add junk and watch."}`}
$("adAdd").addEventListener("click",()=>{if(extra.length<10){extra.push(CMD.map(()=>gss()));run()}});$("adRes").addEventListener("click",()=>{extra=[];hist=[];run()});run()}
{const sv=$("dmSvg");let k="i";function run(){sv.innerHTML="";const X=x=>40+x*15,Y=v=>190-v*7.5;el("line",{x1:40,y1:190,x2:345,y2:190,stroke:"var(--mute)"},sv);el("line",{x1:40,y1:15,x2:40,y2:190,stroke:"var(--mute)"},sv);
const A=x=>5+0.5*x,B=k==="i"?x=>9+0.5*x:k==="s"?x=>5+0.9*x:x=>9+0.9*x;line(sv,[[X(0),Y(A(0))],[X(20),Y(A(20))]],"#2f7de1",3);line(sv,[[X(0),Y(B(0))],[X(20),Y(B(20))]],"#1f9d55",3);
txt(sv,X(20),Y(A(20))+14,"group D = 0",{"text-anchor":"end","font-size":11,fill:"#2f7de1"});txt(sv,X(19.5),Y(B(19.5))-6,"group D = 1",{"text-anchor":"end","font-size":11,fill:"#1f9d55"});txt(sv,345,205,"experience X",{"text-anchor":"end","font-size":11});txt(sv,44,12,"wage Y",{"font-size":11});
$("dmOut").innerHTML={i:"Y = β₁ + β₂D + β₃X: the D = 1 line is shifted up by β₂ but has the same slope β₃. <b>Parallel lines</b>: a constant gap at every X.",s:"Y = β₁ + β₃X + β₄(D·X): same starting point, but the D = 1 line is steeper by β₄. The gap <b>widens with X</b>.",b:"Y = β₁ + β₂D + β₃X + β₄(D·X): different intercept and different slope. This is the dummy-variable version of the Chow test: are β₂ and β₄ both zero?"}[k]}
document.querySelectorAll("#dmK button").forEach(b=>b.addEventListener("click",()=>{k=b.dataset.k;document.querySelectorAll("#dmK button").forEach(x=>x.classList.toggle("on",x===b));run()}));run()}
}{const FX=[80,100,120,140,160,180,200,220,240,260],FY=[70,65,90,95,110,115,120,140,155,150],xm=170,ym=111,Sxx=33000,kk=FX.map(x=>(x-xm)/Sxx);
const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const fit=Y=>{let sxy=0;FX.forEach((x,i)=>sxy+=(x-xm)*Y[i]);const b2=sxy/Sxx,yb=Y.reduce((a,b)=>a+b)/10,b1=yb-b2*xm,rss=Y.reduce((a,y,i)=>a+(y-b1-b2*FX[i])**2,0);return{b2,b1,se:Math.sqrt(rss/8/Sxx)}};
const sim=(s=8,w=1)=>{const X=FX.map(x=>xm+(x-xm)*w);return X.map(x=>17+0.6*x+s*gauss())};
const hist=(sv,vals,lo,hi,y0,h,col,nb=40)=>{const b=new Array(nb).fill(0);vals.forEach(v=>{const k=Math.floor((v-lo)/(hi-lo)*nb);if(k>=0&&k<nb)b[k]++});const mx=Math.max(...b,1);b.forEach((c,k)=>el("rect",{x:20+k*320/nb,y:y0-c/mx*h,width:320/nb-1,height:c/mx*h,fill:col,"fill-opacity":0.75},sv))};
/* RSS lab */
{const sv=$("rsSvg");const rssOf=b=>{const a=ym-b*xm;return FY.reduce((s,y,i)=>s+(y-a-b*FX[i])**2,0)};
function run(){const b=+$("rsB").value,a=ym-b*xm,r=rssOf(b);$("rsBv").textContent=b.toFixed(3);sv.innerHTML="";const X=x=>40+(x-60)*300/220,Y=y=>180-(y-40)*160/140;
el("line",{x1:40,y1:180,x2:345,y2:180,stroke:"var(--mute)"},sv);el("line",{x1:40,y1:15,x2:40,y2:180,stroke:"var(--mute)"},sv);el("line",{x1:X(60),y1:Y(a+b*60),x2:X(280),y2:Y(a+b*280),stroke:"#c77d14","stroke-width":2.5},sv);
FX.forEach((x,i)=>{el("line",{x1:X(x),y1:Y(FY[i]),x2:X(x),y2:Y(a+b*x),stroke:"#e0453a","stroke-width":2},sv);el("circle",{cx:X(x),cy:Y(FY[i]),r:4,fill:"#2f7de1"},sv)});
txt(sv,44,14,"spending Y",{"font-size":11});txt(sv,345,195,"income X",{"text-anchor":"end","font-size":11});
const P=v=>200+(v-0.2)*0,BX=v=>40+(v-0.2)*300/0.6,BY=v=>320-Math.min(v,6000)*100/6000;el("line",{x1:40,y1:320,x2:345,y2:320,stroke:"var(--mute)"},sv);let p="";for(let v=0.2;v<=0.8001;v+=0.005)p+=(p?"L":"M")+BX(v)+","+BY(rssOf(v));el("path",{d:p,fill:"none",stroke:"#7b5cd6","stroke-width":2.5},sv);
el("line",{x1:BX(0.5091),y1:220,x2:BX(0.5091),y2:320,stroke:"#1f9d55","stroke-dasharray":"4 3"},sv);txt(sv,BX(0.5091)+4,232,"OLS 0.5091",{"font-size":11,fill:"#1f9d55"});el("circle",{cx:BX(b),cy:BY(r),r:6,fill:"#e0453a"},sv);txt(sv,44,216,"RSS for each slope",{"font-size":11});[0.2,0.4,0.6,0.8].forEach(v=>txt(sv,BX(v),330,v,{"text-anchor":"middle","font-size":10}));
const d=-2*FY.reduce((s,y,i)=>s+(y-a-b*FX[i])*(FX[i]-xm),0);
$("rsOut").innerHTML=`Line: Ŷ = ${fx(a,2)} + ${b.toFixed(3)}X. RSS = <b>${fx(r,2)}</b> (OLS minimum: 337.27).<br>${Math.abs(b-0.5091)<0.004?"<b>At the bottom.</b> Tilting either way raises RSS: the slope of the RSS curve is zero here. This is exactly where ∂RSS/∂β̂₂ = 0.":d<0?"The RSS curve slopes down here: tilt the line <b>more steeply</b> to reduce the misses.":"The RSS curve slopes up here: tilt the line <b>less steeply</b> to reduce the misses."}`}
$("rsB").addEventListener("input",run);run()}
/* weights */
{const sv=$("kwSvg"),X=i=>40+i*30,Y=v=>100-v*1e4*2.8;el("line",{x1:30,y1:100,x2:345,y2:100,stroke:"var(--mute)"},sv);
kk.forEach((k,i)=>{el("rect",{x:X(i)-9,y:Math.min(Y(k),100),width:18,height:Math.abs(Y(k)-100),fill:k<0?"#e0453a":"#1f9d55","fill-opacity":0.75},sv);txt(sv,X(i),194,FX[i],{"text-anchor":"middle","font-size":10});txt(sv,X(i),k<0?Y(k)+12:Y(k)-4,(k*1000).toFixed(2),{"text-anchor":"middle","font-size":9})});txt(sv,32,14,"weight kᵢ (×1000) on each family",{"font-size":11});
let s=0;$("kwTab").innerHTML="<table><tr><th>X</th><th>x = X − 170</th><th>k = x/33,000</th><th>Y</th><th>k × Y</th></tr>"+FX.map((x,i)=>{s+=kk[i]*FY[i];return `<tr><td>${x}</td><td>${(x-xm)}</td><td>${kk[i].toFixed(5)}</td><td>${FY[i]}</td><td>${(kk[i]*FY[i]).toFixed(4)}</td></tr>`}).join("").replace(/>-/g,">−")+`<tr style="font-weight:800"><td>Sum</td><td>0</td><td>0</td><td>1110</td><td>${s.toFixed(4)} = β̂₂</td></tr></table>`}
/* unbiasedness */
{let est=[];const sv=$("ubSvg");function show(last){sv.innerHTML="";const X=i=>40+i*30;el("line",{x1:30,y1:80,x2:345,y2:80,stroke:"var(--mute)"},sv);
if(last){last.ku.forEach((v,i)=>el("rect",{x:X(i)-9,y:Math.min(80,80-v*2500),width:18,height:Math.abs(v*2500),fill:v<0?"#e0453a":"#1f9d55","fill-opacity":0.75},sv));txt(sv,32,14,"kᵢ × uᵢ for this sample (error contributions)",{"font-size":11})}
el("line",{x1:20,y1:190,x2:340,y2:190,stroke:"var(--mute)"},sv);hist(sv,est,0.3,0.9,190,70,"#7b5cd6",30);const Xh=v=>20+(v-0.3)*320/0.6;el("line",{x1:Xh(0.6),y1:115,x2:Xh(0.6),y2:190,stroke:"#1f9d55","stroke-width":2,"stroke-dasharray":"4 3"},sv);txt(sv,Xh(0.6)+4,126,"true 0.6",{"font-size":11,fill:"#1f9d55"});
const m=est.length?est.reduce((a,b)=>a+b)/est.length:0;$("ubOut").innerHTML=last?`This sample: β̂₂ = 0.6 + Σkᵢuᵢ = 0.6 ${last.e<0?"−":"+"} ${Math.abs(last.e).toFixed(4)} = <b>${(0.6+last.e).toFixed(4)}</b> (green/red bars add to ${last.e.toFixed(4)}).<br>Samples so far: <b>${est.length}</b>; average β̂₂ = <b>${m.toFixed(4)}</b>. Single estimates miss, but the misses cancel on average: E(β̂₂) = β₂ = 0.6.`:"Click to draw a sample."}
const one=()=>{const u=FX.map(()=>8*gauss()),ku=u.map((v,i)=>kk[i]*v),e=ku.reduce((a,b)=>a+b);est.push(0.6+e);return{ku,e}};
$("ubOne").addEventListener("click",()=>show(one()));$("ubMany").addEventListener("click",()=>{let l;for(let i=0;i<200;i++)l=one();show(l)});$("ubReset").addEventListener("click",()=>{est=[];show(null)});show(null)}
/* precision */
{const sv=$("seSvg");function run(){const s=+$("seS").value,w=+$("seW").value;$("seSv").textContent=s;$("seWv").textContent=w.toFixed(1)+"×";sv.innerHTML="";const Xs=FX.map(x=>xm+(x-xm)*w),sxx=Sxx*w*w,se=s/Math.sqrt(sxx);
const XX=x=>20+(x-(-20))*320/380;el("line",{x1:20,y1:40,x2:340,y2:40,stroke:"var(--mute)"},sv);Xs.forEach(x=>el("circle",{cx:XX(x),cy:40,r:4.5,fill:"#1f9d55"},sv));txt(sv,20,22,"the 10 incomes (spread "+w.toFixed(1)+"×)",{"font-size":11});
const est=[];for(let r=0;r<400;r++){const Y=Xs.map(x=>17+0.6*x+s*gauss());let sxy=0;Xs.forEach((x,i)=>sxy+=(x-xm)*Y[i]);est.push(sxy/sxx)}hist(sv,est,0.2,1.0,205,120,"#7b5cd6",40);el("line",{x1:20,y1:205,x2:340,y2:205,stroke:"var(--mute)"},sv);[0.2,0.4,0.6,0.8,1.0].forEach(v=>txt(sv,20+(v-0.2)*400,220,v,{"text-anchor":"middle","font-size":10}));
const m=est.reduce((a,b)=>a+b)/400,sd=Math.sqrt(est.reduce((a,b)=>a+(b-m)**2,0)/399);
$("seOut").innerHTML=`Formula: se(β̂₂) = σ/√Σx² = ${s}/√${fx(sxx,0)} = <b>${se.toFixed(4)}</b>. Simulated spread of the 400 estimates: <b>${sd.toFixed(4)}</b>.<br>${s>=12?"Lots of noise: estimates scatter widely.":w<=0.6?"Incomes bunched together: hard to see the slope, estimates scatter widely.":w>=1.6?"Incomes spread out: the slope is pinned down tightly.":"Raise σ or bunch the incomes to see precision fall; spread the incomes to see it improve."}`}
["seS","seW"].forEach(i=>$(i).addEventListener("input",run));run()}
/* best */
{const sv=$("bsSvg");function go(){sv.innerHTML="";const o=[],e=[];for(let r=0;r<1000;r++){const Y=sim();o.push(fit(Y).b2);e.push((Y[9]-Y[0])/180)}
const Xh=v=>20+(v-0.3)*320/0.6;hist(sv,o,0.3,0.9,95,70,"#7b5cd6",40);hist(sv,e,0.3,0.9,195,70,"#c77d14",40);[95,195].forEach(y=>el("line",{x1:20,y1:y,x2:340,y2:y,stroke:"var(--mute)"},sv));el("line",{x1:Xh(0.6),y1:15,x2:Xh(0.6),y2:195,stroke:"#1f9d55","stroke-dasharray":"4 3","stroke-width":2},sv);
txt(sv,22,22,"OLS (all 10 families)",{"font-size":11,fill:"#7b5cd6"});txt(sv,22,122,"rival: two end families only",{"font-size":11,fill:"#c77d14"});[0.3,0.45,0.6,0.75,0.9].forEach(v=>txt(sv,Xh(v),212,v,{"text-anchor":"middle","font-size":10}));
const st=a=>{const m=a.reduce((x,y)=>x+y)/a.length;return[m,a.reduce((x,y)=>x+(y-m)**2,0)/(a.length-1)]},[mo,vo]=st(o),[me,ve]=st(e);
$("bsOut").innerHTML=`Average estimate: OLS <b>${mo.toFixed(3)}</b>, rival <b>${me.toFixed(3)}</b> (both ≈ 0.6: both unbiased).<br>Variance: OLS ${vo.toFixed(5)}, rival ${ve.toFixed(5)}; ratio <b>${(ve/vo).toFixed(2)}</b> (theory 2.04). OLS is the more precise: <b>best</b> among linear unbiased estimators.`}
$("bsGo").addEventListener("click",go);go()}
/* CI */
{const sv=$("ciSvg2");function go(n){sv.innerHTML="";const Xh=v=>20+(v-0.3)*320/0.6;el("line",{x1:Xh(0.6),y1:5,x2:Xh(0.6),y2:240,stroke:"#1f9d55","stroke-width":2},sv);txt(sv,Xh(0.6)+4,254,"true β₂ = 0.6",{"font-size":11,fill:"#1f9d55"});let hit=0;
for(let r=0;r<n;r++){const f=fit(sim()),lo=f.b2-2.306*f.se,hi=f.b2+2.306*f.se,ok=lo<=0.6&&0.6<=hi;if(ok)hit++;const y=10+r*228/n;el("line",{x1:Xh(Math.max(0.3,lo)),y1:y,x2:Xh(Math.min(0.9,hi)),y2:y,stroke:ok?"#2f7de1":"#e0453a","stroke-width":n>50?1.6:3},sv);el("circle",{cx:Xh(f.b2),cy:y,r:n>50?1.6:3,fill:"var(--ink)"},sv)}
$("ciOut2").innerHTML=`<b>${hit} of ${n}</b> intervals (${fx(100*hit/n,0)}%) contain the true slope. Each interval either catches 0.6 or not; it is the <em>method</em> that catches it 95% of the time. Your real interval 0.4268–0.5914 is one such net.`}
$("ciGo20").addEventListener("click",()=>go(20));$("ciGo100").addEventListener("click",()=>go(100));go(20)}
}
{const sv=$("u0Svg"),ks=Object.keys(POP).map(Number);let cur=80;
$("u0K").innerHTML=ks.map(k=>`<button data-x="${k}"${k===80?' class="on"':""}>${k}</button>`).join("");
function run(){const ys=POP[cur],n=ys.length,m=ys.reduce((a,b)=>a+b)/n,us=ys.map(y=>y-m);sv.innerHTML="";const lo=Math.min(...ys)-12,hi=Math.max(...ys)+12,Y=v=>200-(v-lo)*180/(hi-lo),X=i=>70+i*(250/Math.max(1,n-1));
el("line",{x1:40,y1:Y(m),x2:345,y2:Y(m),stroke:"#c77d14","stroke-width":3},sv);txt(sv,44,16,"orange line: group average = "+fx(m,2),{"font-size":12,fill:"#c77d14"});
ys.forEach((y,i)=>{el("line",{x1:X(i),y1:Y(m),x2:X(i),y2:Y(y),stroke:"#e0453a","stroke-width":3},sv);el("circle",{cx:X(i),cy:Y(y),r:6,fill:"#2f7de1"},sv);txt(sv,X(i),y>=m?Y(y)-10:Y(y)+18,y,{"text-anchor":"middle","font-size":11});txt(sv,X(i)+6,(Y(y)+Y(m))/2+4,(us[i]>0?"+":"")+fx(us[i],1).replace("-","−"),{"font-size":11,fill:"#e0453a"})});
txt(sv,40,224,"families with income "+cur,{"font-size":11});
const pos=us.filter(u=>u>0).reduce((a,b)=>a+b,0),neg=us.filter(u=>u<0).reduce((a,b)=>a+b,0);
$("u0Out").innerHTML=`Group X = ${cur}: spending ${ys.join(", ")} → average E(Y | X = ${cur}) = ${ys.reduce((a,b)=>a+b)}/${n} = <b>${fx(m,2)}</b>.<br>u’s above the average add to <b>+${fx(pos,2)}</b>, below add to <b>${fx(neg,2).replace("-","−")}</b>: total <b>${fx(Math.abs(pos+neg)<1e-9?0:pos+neg,2)}</b>, so the average u is <b>0</b>. Different groups, different spreads, always balanced.`}
document.querySelectorAll("#u0K button").forEach(b=>b.addEventListener("click",()=>{cur=+b.dataset.x;document.querySelectorAll("#u0K button").forEach(x=>x.classList.toggle("on",x===b));run()}));run()}
{const sv=$("dsSvg");let k="z";const npdf=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
const cpdf=(x,v)=>x<=0?0:Math.exp((v/2-1)*Math.log(x)-x/2-(v/2)*Math.log(2)-lgamma(v/2));
const fpdf=(x,a,b)=>x<=0?0:Math.exp(0.5*(a*Math.log(a*x)+b*Math.log(b)-(a+b)*Math.log(a*x+b))-Math.log(x)-(lgamma(a/2)+lgamma(b/2)-lgamma((a+b)/2)));
const integ=(f,a,b,n=600)=>{let s=0,h=(b-a)/n;for(let i=0;i<n;i++)s+=f(a+(i+0.5)*h)*h;return s};
const crit=(f,lo,hi,tail)=>{let a=lo,b=hi;for(let i=0;i<50;i++){const m=(a+b)/2;integ(f,m,hi*3)>tail?a=m:b=m}return(a+b)/2};
function run(){const d=+$("dsD").value;$("dsDv").textContent=k==="z"?"(not needed)":k==="f"?`${d} and 20`:d;sv.innerHTML="";
let f,x0,x1,c,two,lab;if(k==="z"){f=npdf;x0=-4;x1=4;c=1.96;two=true}else if(k==="t"){f=x=>tpdf(x,d);x0=-5;x1=5;c=crit(f,0,8,0.025);two=true}else if(k==="c"){f=x=>cpdf(x,d);x0=0;x1=Math.max(12,d+4*Math.sqrt(2*d));c=crit(f,0,x1,0.05);two=false}else{f=x=>fpdf(x,d,20);x0=0;x1=6;c=crit(f,0,6,0.05);two=false}
let ym=0;for(let x=x0;x<=x1;x+=(x1-x0)/200)ym=Math.max(ym,f(x)||0);ym=Math.min(ym*1.1,k==="c"&&d<2?1.2:ym*1.1);
const X=x=>25+(x-x0)*320/(x1-x0),Y=y=>180-Math.min(y,ym)/ym*160;
const shade=(a,b)=>{let p=`M${X(a)},${Y(0)}`;for(let x=a;x<=b;x+=(b-a)/60)p+=`L${X(x)},${Y(f(x))}`;p+=`L${X(b)},${Y(0)}Z`;el("path",{d:p,fill:"#e0453a","fill-opacity":0.4},sv)};
shade(c,x1);if(two)shade(x0,-c);let p="";for(let x=x0+1e-3;x<=x1;x+=(x1-x0)/240)p+=(p?"L":"M")+X(x)+","+Y(f(x));el("path",{d:p,fill:"none",stroke:"#2f7de1","stroke-width":2.5},sv);el("line",{x1:X(x0),y1:180,x2:X(x1),y2:180,stroke:"var(--mute)"},sv);
txt(sv,X(c),196,fx(c,2),{"text-anchor":"middle","font-size":12,fill:"#e0453a"});if(two)txt(sv,X(-c),196,fx(-c,2),{"text-anchor":"middle","font-size":12,fill:"#e0453a"});
const msg={z:"Standard normal. 2.5% in each tail beyond ±1.96. Used when σ is known or the sample is large.",
t:`t with ${d} df: the cut-off is ±${fx(c,3)}, wider than 1.96 because estimating σ adds uncertainty. Slide df up: the cut-off falls towards 1.96 and the tails thin out. In a regression, df = n − k.`,
c:`χ² with ${d} df: only positive values; its centre (mean) is ${d}. The 5% cut-off is ${fx(c,3)}: a statistic bigger than this is surprising. Used for tests such as White, LM and Jarque–Bera.`,
f:`F with ${d} and 20 df: a ratio of two variances, so it hovers around 1 when nothing is going on. The 5% cut-off is ${fx(c,3)}. Used to test several coefficients at once.`};$("dsOut").innerHTML=msg[k]}
document.querySelectorAll("#dsK button").forEach(b=>b.addEventListener("click",()=>{k=b.dataset.k;document.querySelectorAll("#dsK button").forEach(x=>x.classList.toggle("on",x===b));run()}));$("dsD").addEventListener("input",run);run()}{const sv=$("dfSvg");function run(){const a=+$("dfA").value,b=+$("dfB").value,c=-a-b;$("dfAv").textContent=a;$("dfBv").textContent=b;sv.innerHTML="";const Y=v=>75-v*3.2;el("line",{x1:20,y1:75,x2:340,y2:75,stroke:"var(--mute)"},sv);
[[a,"x₁ (free)","#2f7de1"],[b,"x₂ (free)","#2f7de1"],[c,"x₃ (forced)","#e0453a"]].forEach(([v,l,col],i)=>{const x=60+i*100;el("rect",{x:x,y:Math.min(Y(v),75),width:50,height:Math.abs(Y(v)-75),fill:col,"fill-opacity":0.7},sv);txt(sv,x+25,v>=0?Y(v)-4:Y(v)+13,v,{"text-anchor":"middle","font-size":12});txt(sv,x+25,146,l,{"text-anchor":"middle","font-size":11})});
$("dfOut").innerHTML=`x₁ + x₂ + x₃ must equal 0, so once you choose x₁ = ${a} and x₂ = ${b}, x₃ has no choice: it must be ${c}. Three numbers, but only <b>2 degrees of freedom</b>. That is why the sample variance divides by n − 1, and why a regression with k estimated coefficients leaves n − k df.`}["dfA","dfB"].forEach(i=>$(i).addEventListener("input",run));run()}
/* ---------- tables ---------- */
{const keys=Object.keys(POP);let h="<tr><th class='l'>X →</th>"+keys.map(k=>`<th>${k}</th>`).join("")+"</tr>";
for(let r=0;r<7;r++)h+="<tr><td class='l'>"+(r===0?"Y":"")+"</td>"+keys.map(k=>`<td>${POP[k][r]??"–"}</td>`).join("")+"</tr>";
h+="<tr><td class='l'><b>Total</b></td>"+keys.map(k=>`<td>${POP[k].reduce((a,b)=>a+b,0)}</td>`).join("")+"</tr>";
h+="<tr><td class='l'><b>E(Y|X)</b></td>"+keys.map(k=>`<td><b>${POP[k].reduce((a,b)=>a+b,0)/POP[k].length}</b></td>`).join("")+"</tr>";$("t21").innerHTML=h}
{let h="<tr><th>Y</th><th>X</th><th>XY</th><th>X²</th><th>x</th><th>y</th><th>x²</th><th>xy</th><th>Ŷ</th><th>û</th></tr>";let s=[0,0,0,0,0,0,0,0];
CX.forEach((x,i)=>{const y=CY[i],dx=x-170,dy=y-111,yh=24.4545+0.5090909*x,u=y-yh;h+=`<tr><td>${y}</td><td>${x}</td><td>${x*y}</td><td>${x*x}</td><td>${dx}</td><td>${dy}</td><td>${dx*dx}</td><td>${dx*dy}</td><td>${yh.toFixed(2)}</td><td>${u.toFixed(2)}</td></tr>`;[y,x,x*y,x*x,dx,dy,dx*dx,dx*dy].forEach((v,j)=>s[j]+=v)});
h+=`<tr><th>${s[0]}</th><th>${s[1]}</th><th>${s[2]}</th><th>${s[3]}</th><th>0</th><th>0</th><th>${s[6]}</th><th>${s[7]}</th><th>1110</th><th>0</th></tr>`;$("t33").innerHTML=h}
$("cmTab").innerHTML="<tr><th>#</th><th>CM</th><th>FLR</th><th>PGNP</th><th>TFR</th></tr>"+CMD.map((r,i)=>`<tr><td>${i+1}</td><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("");
$("wTab").innerHTML="<tr><th>#</th><th>Wage Y</th><th>D (male=1)</th><th>Experience X</th></tr>"+WY.map((y,i)=>`<tr><td>${i+1}</td><td>${y}</td><td>${WD[i]}</td><td>${WX[i]}</td></tr>`).join("");
/* ---------- flowchart ---------- */
{const g=$("fl"),labs=["Problem","Variables","Data","Specify model","Choose method","Fit model","Validate","Use model"];
labs.forEach((l,i)=>{const col=i<4?0:1,row=i<4?i:7-i,x=col?230:30,y=14+row*70;el("rect",{x,y,width:140,height:44,rx:12,fill:"color-mix(in srgb,#ff6b35 18%,transparent)",stroke:"#ff6b35","stroke-width":2},g);txt(g,x+70,y+27,(i+1)+". "+l,{"text-anchor":"middle","font-weight":800});
if(i<3)el("line",{x1:x+70,y1:y+44,x2:x+70,y2:y+68,stroke:"#ff6b35","stroke-width":2,"marker-end":"url(#ar)"},g);
if(i>=4&&i<7)el("line",{x1:x+70,y1:y,x2:x+70,y2:y-24,stroke:"#ff6b35","stroke-width":2,"marker-end":"url(#ar)"},g)});
el("line",{x1:170,y1:250,x2:226,y2:250,stroke:"#ff6b35","stroke-width":2,"marker-end":"url(#ar)"},g);
el("path",{d:"M300 154 C 220 140 220 140 172 166",fill:"none",stroke:"#e0453a","stroke-width":2,"stroke-dasharray":"5 4","marker-end":"url(#ar)"},g);
txt(g,236,140,"if model fails",{"font-size":12,fill:"#e0453a"})}
/* ---------- population lab ---------- */
{let sel=null,line=false;const svg=$("popSvg");
function draw(){const f=frame(svg,[60,280],[40,200],{xt:[80,120,160,200,240],yt:[50,100,150,200],xl:"Weekly income X",yl:"Consumption Y"});
for(const k in POP){POP[k].forEach(v=>el("circle",{cx:f.sx(+k),cy:f.sy(v),r:sel==k?6:4.5,fill:sel==k?"#2f7de1":"color-mix(in srgb,#2f7de1 45%,transparent)"},svg));
const m=POP[k].reduce((a,b)=>a+b,0)/POP[k].length;el("rect",{x:f.sx(+k)-7,y:f.sy(m)-2,width:14,height:4,fill:"#8b5cf6"},svg)}
if(line)el("line",{x1:f.sx(70),y1:f.sy(17+0.6*70),x2:f.sx(270),y2:f.sy(17+0.6*270),stroke:"#8b5cf6","stroke-width":3},svg);
if(line)txt(svg,f.sx(150),f.sy(17+0.6*265),"E(Y|X) = 17 + 0.6X",{"font-weight":800,fill:"#8b5cf6"})}
const bt=$("popBtns");Object.keys(POP).forEach(k=>{const b=document.createElement("button");b.textContent="X="+k;b.addEventListener("click",()=>{sel=k;[...bt.children].forEach(c=>c.classList.toggle("on",c===b));const v=POP[k],m=v.reduce((a,c)=>a+c,0)/v.length;$("popOut").innerHTML=`<b>X = ${k}</b>: ${v.length} families spend ${v.join(", ")}. Each has probability 1/${v.length}. Conditional mean E(Y | X=${k}) = ${v.reduce((a,c)=>a+c,0)}/${v.length} = <b>${m}</b>. Deviations u = ${v.map(y=>(y-m>0?"+":"")+(y-m)).join(", ")}, which sum to 0.`;draw()});bt.appendChild(b)});
$("popLine").addEventListener("click",e=>{line=!line;e.target.classList.toggle("on",line);draw()});draw()}
/* ---------- RSS lab ---------- */
{const svg=$("rssSvg"),A=$("rssA"),B=$("rssB");
function draw(){const a=+A.value,b=+B.value;$("rssAv").textContent=a.toFixed(1);$("rssBv").textContent=b.toFixed(3);
const f=frame(svg,[60,280],[40,190],{xt:[80,120,160,200,240],yt:[50,100,150],xl:"X",yl:"Y"});let rss=0;
CX.forEach((x,i)=>{const y=CY[i],yh=a+b*x,u=y-yh;rss+=u*u;const h=Math.abs(f.sy(y)-f.sy(yh));el("rect",{x:f.sx(x),y:Math.min(f.sy(y),f.sy(yh)),width:Math.min(h,40),height:h,fill:"color-mix(in srgb,#e0453a 22%,transparent)",stroke:"#e0453a"},svg);el("circle",{cx:f.sx(x),cy:f.sy(y),r:5,fill:"#2f7de1"},svg)});
el("line",{x1:f.sx(60),y1:f.sy(a+b*60),x2:f.sx(280),y2:f.sy(a+b*280),stroke:"#1f9d55","stroke-width":3},svg);
const best=337.27;$("rssOut").innerHTML=`Your line: Ŷ = ${a.toFixed(1)} + ${b.toFixed(3)}X → <b>RSS = ${rss.toFixed(2)}</b>. Minimum possible (OLS): 337.27 ${rss-best<0.5?"<b>You found it!</b>":`(you are ${(rss-best).toFixed(1)} above it)`}`}
A.addEventListener("input",draw);B.addEventListener("input",draw);$("rssSnap").addEventListener("click",()=>{A.value=24.5;B.value=0.51;draw()});draw()}
/* ---------- OLS calculator ---------- */
{const ta=$("olsData"),svg=$("olsSvg");const def=CX.map((x,i)=>x+", "+CY[i]).join("\n");ta.value=def;
function run(){const pts=ta.value.split(/\n/).map(l=>l.split(/[ ,;\t]+/).filter(Boolean).map(Number)).filter(p=>p.length>=2&&p.every(Number.isFinite));
const n=pts.length;if(n<3){$("olsOut").textContent="Enter at least 3 (X, Y) pairs.";svg.innerHTML="";return}
const X=pts.map(p=>p[0]),Y=pts.map(p=>p[1]),xm=X.reduce((a,b)=>a+b)/n,ym=Y.reduce((a,b)=>a+b)/n;let sxx=0,sxy=0,syy=0,sX2=0;
X.forEach((x,i)=>{sxx+=(x-xm)**2;sxy+=(x-xm)*(Y[i]-ym);syy+=(Y[i]-ym)**2;sX2+=x*x});if(sxx===0){$("olsOut").textContent="All X are equal: Σx² = 0, so β̂₂ is undefined (Assumption 7).";return}
const b2=sxy/sxx,b1=ym-b2*xm,rss=syy-b2*b2*sxx,s2=rss/(n-2),se2=Math.sqrt(s2/sxx),se1=Math.sqrt(s2*sX2/(n*sxx)),r2=1-rss/syy,tc=tinv(0.975,n-2),F=(b2*b2*sxx)/s2;
$("olsOut").innerHTML=`n = ${n}, X̄ = ${fx(xm,3)}, Ȳ = ${fx(ym,3)}, Σx² = ${fx(sxx,3)}, Σxy = ${fx(sxy,3)}, Σy² = ${fx(syy,3)}<br>
<b>Ŷ = ${fx(b1)} + ${fx(b2)} X</b><br>se: (${fx(se1)}) (${fx(se2)}) · t: (${fx(b1/se1,3)}) (${fx(b2/se2,3)}) · p(slope) = ${fx(2*(1-tcdf(Math.abs(b2/se2),n-2)),5)}<br>
RSS = ${fx(rss,3)}, σ̂² = ${fx(s2)}, r² = ${fx(r2)}, r = ${fx(Math.sign(b2)*Math.sqrt(r2))}, F(1,${n-2}) = ${fx(F,3)}<br>
95% CI for β₂: ${fx(b2-tc*se2)} to ${fx(b2+tc*se2)} (t crit = ${fx(tc,3)})`;
const xr=[Math.min(...X),Math.max(...X)],yr=[Math.min(...Y),Math.max(...Y)],px=(xr[1]-xr[0])*0.08||1,py=(yr[1]-yr[0])*0.1||1;
const f=frame(svg,[xr[0]-px,xr[1]+px],[yr[0]-py,yr[1]+py],{xl:"X",yl:"Y"});X.forEach((x,i)=>{const yh=b1+b2*x;el("line",{x1:f.sx(x),y1:f.sy(Y[i]),x2:f.sx(x),y2:f.sy(yh),stroke:"#e0453a","stroke-width":2},svg);el("circle",{cx:f.sx(x),cy:f.sy(Y[i]),r:5,fill:"#2f7de1"},svg)});
el("line",{x1:f.sx(xr[0]-px),y1:f.sy(b1+b2*(xr[0]-px)),x2:f.sx(xr[1]+px),y2:f.sy(b1+b2*(xr[1]+px)),stroke:"#1f9d55","stroke-width":3},svg)}
ta.addEventListener("input",run);$("olsReset").addEventListener("click",()=>{ta.value=def;run()});run()}
/* ---------- homo/hetero ---------- */
{const svg=$("homoSvg");function draw(h){svg.innerHTML="";el("line",{x1:30,y1:220,x2:390,y2:220,class:"ax"},svg);el("line",{x1:30,y1:220,x2:30,y2:10,class:"ax"},svg);
el("line",{x1:40,y1:190,x2:380,y2:60,stroke:"#8b5cf6","stroke-width":3},svg);
[80,170,260,350].forEach((x,i)=>{const yc=190-(x-40)*130/340,w=h?10+i*12:22;let d="";for(let k=-3;k<=3.01;k+=0.25){const y=yc+k*w,px=x+42*Math.exp(-k*k/2);d+=(d?"L":"M")+px+","+y}el("path",{d,fill:"none",stroke:"#e0453a","stroke-width":2.5},svg);el("line",{x1:x,y1:yc-3*w,x2:x,y2:yc+3*w,stroke:"var(--mute)","stroke-dasharray":"3 3"},svg)});
txt(svg,210,238,"X →",{"text-anchor":"middle"});txt(svg,300,40,h?"spread grows with X":"same spread everywhere",{"font-weight":800,fill:"#e0453a"})}
$("homoBtn").addEventListener("click",()=>{draw(false);$("homoBtn").classList.add("on");$("heteroBtn").classList.remove("on")});
$("heteroBtn").addEventListener("click",()=>{draw(true);$("heteroBtn").classList.add("on");$("homoBtn").classList.remove("on")});draw(false)}
/* ---------- sampling lab ---------- */
{const svg=$("sampSvg"),est=[];const keys=Object.keys(POP).map(Number);
function one(){const Y=keys.map(k=>POP[k][Math.floor(Math.random()*POP[k].length)]);const xm=170,ym=Y.reduce((a,b)=>a+b)/10;let sxy=0;keys.forEach((x,i)=>sxy+=(x-xm)*(Y[i]-ym));return sxy/33000}
function draw(){const f=frame(svg,[0.3,0.9],[0,1],{xt:[0.4,0.5,0.6,0.7,0.8],xl:"estimated slope β̂₂",L:20,B:30});if(!est.length){$("sampOut").textContent="No samples yet.";return}
const bins=Array(30).fill(0);est.forEach(b=>{const i=Math.floor((b-0.3)/0.02);if(i>=0&&i<30)bins[i]++});const mx=Math.max(...bins);
bins.forEach((c,i)=>{if(!c)return;const x0=f.sx(0.3+i*0.02),x1=f.sx(0.32+i*0.02),h=c/mx;el("rect",{x:x0+1,y:f.sy(h),width:x1-x0-2,height:f.sy(0)-f.sy(h),fill:"#e0a800",rx:2},svg)});
el("line",{x1:f.sx(0.6),y1:f.sy(0),x2:f.sx(0.6),y2:f.sy(1),stroke:"#8b5cf6","stroke-width":3},svg);txt(svg,f.sx(0.6)+5,f.T+14,"true β₂ = 0.6",{fill:"#8b5cf6","font-weight":800});
const m=est.reduce((a,b)=>a+b)/est.length,sd=Math.sqrt(est.reduce((a,b)=>a+(b-m)**2,0)/Math.max(1,est.length-1));
$("sampOut").innerHTML=`Samples: <b>${est.length}</b> · last β̂₂ = ${fx(est[est.length-1])} · <b>average of all β̂₂ = ${fx(m)}</b> (close to 0.6, so unbiased) · standard deviation across samples = ${fx(sd)}`}
$("sampOne").addEventListener("click",()=>{est.push(one());draw()});$("sampMany").addEventListener("click",()=>{for(let i=0;i<500;i++)est.push(one());draw()});$("sampClear").addEventListener("click",()=>{est.length=0;draw()});draw()}
/* ---------- GM curves ---------- */
{const svg=$("gmSvg");const f=frame(svg,[-4,4],[0,1.05],{L:12,B:26});const c=(s,col,lab)=>{let d="";for(let x=-4;x<=4.01;x+=0.05)d+=(d?"L":"M")+f.sx(x)+","+f.sy(Math.exp(-x*x/(2*s*s))/s*0.8);el("path",{d,fill:"none",stroke:col,"stroke-width":3},svg)};
c(1,"#8b5cf6");c(1.8,"#ef7d00");el("line",{x1:f.sx(0),y1:f.sy(0),x2:f.sx(0),y2:f.sy(1),stroke:"var(--mute)","stroke-dasharray":"4 4"},svg);
txt(svg,f.sx(0),f.H-6,"true β₂",{"text-anchor":"middle","font-weight":700});txt(svg,f.sx(0.9),f.sy(0.72),"β̂₂ (OLS)",{fill:"#8b5cf6","font-weight":800});txt(svg,f.sx(2.0),f.sy(0.33),"β*₂",{fill:"#ef7d00","font-weight":800})}
/* ---------- CI number line ---------- */
{const svg=$("ciSvg");svg.innerHTML="";const sx=v=>20+(v-0.25)/(0.7-0.25)*360;el("line",{x1:20,y1:60,x2:380,y2:60,class:"ax"},svg);
[0.3,0.4,0.5,0.6,0.7].forEach(v=>{el("line",{x1:sx(v),y1:55,x2:sx(v),y2:65,class:"ax"},svg);txt(svg,sx(v),82,String(v),{"text-anchor":"middle","font-size":12})});
el("rect",{x:sx(0.4268),y:48,width:sx(0.5914)-sx(0.4268),height:24,rx:8,fill:"color-mix(in srgb,#e0453a 25%,transparent)",stroke:"#e0453a"},svg);
el("circle",{cx:sx(0.5091),cy:60,r:6,fill:"#8b5cf6"},svg);txt(svg,sx(0.5091),40,"β̂₂ = 0.5091",{"text-anchor":"middle","font-weight":800,fill:"#8b5cf6"});
el("circle",{cx:sx(0.3),cy:60,r:6,fill:"#e0453a"},svg);txt(svg,sx(0.3),102,"H₀: 0.3, outside → reject",{"text-anchor":"start","font-size":12,"font-weight":700,fill:"#e0453a"});
txt(svg,sx(0.4268),40,"0.4268",{"text-anchor":"end","font-size":12});txt(svg,sx(0.5914),40,"0.5914",{"text-anchor":"start","font-size":12})}
/* ---------- t machine ---------- */
{const ids=["tB","tH","tS","tD","tA","tT"],svg=$("tSvg");
function run(){const b=+$("tB").value,h=+$("tH").value,s=+$("tS").value,v=Math.max(1,Math.round(+$("tD").value)),a=+$("tA").value,two=$("tT").value==="2";
if(!(s>0)){$("tOut").textContent="The standard error must be positive.";return}
const t=(b-h)/s,c=two?tinv(1-a/2,v):tinv(1-a,v),p=two?2*(1-tcdf(Math.abs(t),v)):1-tcdf(t,v),rej=two?Math.abs(t)>c:t>c;
const lim=Math.max(4.5,Math.min(Math.abs(t)+1,20));const f=frame(svg,[-lim,lim],[0,0.42],{L:10,B:26,xt:[-Math.round(lim*0.7),0,Math.round(lim*0.7)]});
const sh=(x0,x1)=>{let d=`M${f.sx(x0)},${f.sy(0)}`;for(let x=x0;x<=x1;x+=(x1-x0)/60)d+=`L${f.sx(x)},${f.sy(tpdf(x,v))}`;d+=`L${f.sx(x1)},${f.sy(0)}Z`;el("path",{d,fill:"color-mix(in srgb,#e0453a 35%,transparent)"},svg)};
sh(c,lim);if(two)sh(-lim,-c);let d="";for(let x=-lim;x<=lim;x+=lim/100)d+=(d?"L":"M")+f.sx(x)+","+f.sy(tpdf(x,v));el("path",{d,fill:"none",stroke:"#e0453a","stroke-width":2.5},svg);
const tx=Math.max(-lim,Math.min(lim,t));el("line",{x1:f.sx(tx),y1:f.sy(0),x2:f.sx(tx),y2:f.sy(0.4),stroke:"#8b5cf6","stroke-width":3},svg);txt(svg,f.sx(tx),f.T+10,"t = "+t.toFixed(3),{"text-anchor":tx>0?"end":"start","font-weight":800,fill:"#8b5cf6"});
$("tOut").innerHTML=`t = (${b} − ${h}) / ${s} = <b class="big">${fx(t,3)}</b><br>Critical value (${two?"two":"one"}-tail, α = ${a*100}%, df = ${v}) = ${fx(c,3)} · p-value = ${fx(p,5)}<br><b>${rej?"Reject H₀: the result is statistically significant.":"Do not reject H₀: the result is not significant."}</b>`}
ids.forEach(i=>$(i).addEventListener("input",run));
const set=(b,h,s,d)=>{$("tB").value=b;$("tH").value=h;$("tS").value=s;$("tD").value=d;run()};
$("tP1").addEventListener("click",()=>set(0.5091,0,0.0357,8));$("tP2").addEventListener("click",()=>set(0.4368,0.5,0.0783,53));$("tP3").addEventListener("click",()=>set(-2.2316,0,0.2099,61));run()}
/* ---------- prediction lab ---------- */
{const svg=$("predSvg"),s2=42.159,tc=2.306;const band=(x,ind)=>tc*Math.sqrt(s2*((ind?1:0)+0.1+(x-170)**2/33000));
function draw(){const x0=+$("pX").value;$("pXv").textContent=x0;const f=frame(svg,[50,290],[20,200],{xt:[60,100,140,180,220,260],yt:[50,100,150,200],xl:"X",yl:"Y"});
const path=(sg,ind)=>{let d="";for(let x=50;x<=290;x+=4)d+=(d?"L":"M")+f.sx(x)+","+f.sy(24.4545+0.5091*x+sg*band(x,ind));return d};
el("path",{d:path(1,true),fill:"none",stroke:"#d6409f","stroke-width":2,"stroke-dasharray":"6 4"},svg);el("path",{d:path(-1,true),fill:"none",stroke:"#d6409f","stroke-width":2,"stroke-dasharray":"6 4"},svg);
el("path",{d:path(1,false),fill:"none",stroke:"#0aa6b8","stroke-width":2.5},svg);el("path",{d:path(-1,false),fill:"none",stroke:"#0aa6b8","stroke-width":2.5},svg);
el("line",{x1:f.sx(50),y1:f.sy(24.4545+0.5091*50),x2:f.sx(290),y2:f.sy(24.4545+0.5091*290),stroke:"#1f9d55","stroke-width":3},svg);
CX.forEach((x,i)=>el("circle",{cx:f.sx(x),cy:f.sy(CY[i]),r:4,fill:"#2f7de1"},svg));const yh=24.4545+0.5091*x0;
el("line",{x1:f.sx(x0),y1:f.sy(yh-band(x0,true)),x2:f.sx(x0),y2:f.sy(yh+band(x0,true)),stroke:"#8b5cf6","stroke-width":4,opacity:0.6},svg);el("circle",{cx:f.sx(x0),cy:f.sy(yh),r:6,fill:"#8b5cf6"},svg);
txt(svg,f.L+6,f.T+12,"solid: mean CI · dashed: individual CI",{"font-size":12});
$("predOut").innerHTML=`Ŷ₀ = 24.4545 + 0.5091(${x0}) = <b>${fx(yh)}</b><br>Mean: se = ${fx(band(x0,false)/tc)}, 95% CI ${fx(yh-band(x0,false))} to ${fx(yh+band(x0,false))}<br>Individual: se = ${fx(band(x0,true)/tc)}, 95% CI ${fx(yh-band(x0,true))} to ${fx(yh+band(x0,true))}${x0<80||x0>260?"<br><b>X₀ lies outside the sample range (80–260): extrapolation is risky.</b>":""}`}
$("pX").addEventListener("input",draw);draw()}
/* ---------- scaling lab ---------- */
{function run(){const w1=+$("w1").value,w2=+$("w2").value;const X=CX.map(x=>x*w2),Y=CY.map(y=>y*w1);const r=ols(X.map(x=>[1,x]),Y);
$("scaleOut").innerHTML=`Ŷ* = <b>${r.beta[0].toPrecision(6)}</b> + <b>${r.beta[1].toPrecision(5)}</b> X*<br>se: (${r.se[0].toPrecision(5)}) (${r.se[1].toPrecision(4)}) · t: (${fx(r.t[0],3)}) (${fx(r.t[1],3)}) · r² = ${fx(r.R2)}<br>Rule check: intercept ×w₁ = ×${w1}; slope ×w₁/w₂ = ×${+(w1/w2).toPrecision(4)}. <b>The t values and r² never change.</b>`}
$("w1").addEventListener("input",run);$("w2").addEventListener("input",run);run()}
/* ---------- functional form lab ---------- */
{const svg=$("ffSvg");function run(){const m=$("ffSel").value,b=+$("ffB").value;$("ffBv").textContent=b.toFixed(2);
const fn={lin:x=>1+b*x,loglog:x=>Math.exp(0.2+b*Math.log(x)),loglin:x=>Math.exp(0.2+b*x*0.3),linlog:x=>2+b*Math.log(x),recip:x=>2+b/x,logrecip:x=>Math.exp(1-b/x)}[m];
const xs=[];for(let x=0.2;x<=6;x+=0.05)xs.push(x);const ys=xs.map(fn).filter(Number.isFinite);let lo=Math.min(...ys),hi=Math.max(...ys);if(hi-lo<1e-6){lo-=1;hi+=1}const cl=v=>Math.max(lo,Math.min(hi,v));
const f=frame(svg,[0,6],[lo-(hi-lo)*0.05,hi+(hi-lo)*0.05],{xl:"X",yl:"Y",L:28});let d="";xs.forEach(x=>{const y=fn(x);if(Number.isFinite(y))d+=(d?"L":"M")+f.sx(x)+","+f.sy(cl(y))});el("path",{d,fill:"none",stroke:"#d6409f","stroke-width":3.5},svg);
if(m==="recip"||m==="logrecip"){const as=m==="recip"?2:Math.E;if(as>=lo&&as<=hi){el("line",{x1:f.sx(0),y1:f.sy(as),x2:f.sx(6),y2:f.sy(as),stroke:"var(--mute)","stroke-dasharray":"5 4"},svg);txt(svg,f.sx(5.8),f.sy(as)-6,"asymptote",{"text-anchor":"end","font-size":12})}}
const info={lin:"Constant slope β₂. The elasticity changes along the line.",loglog:"Constant elasticity = β₂. β₂ > 1 curves upward, 0 < β₂ < 1 is concave, β₂ < 0 is a demand-type curve.",loglin:"Y grows at a constant relative rate: 100·β₂ is the % change in Y per unit of X (or of time).",linlog:"An absolute change in Y per % change in X. With β₂ > 0, Y rises at a decreasing rate (Engel curve).",recip:"Y → β₁ as X → ∞. With β₂ > 0 Y falls towards the floor (child mortality); with β₂ < 0 it rises to a ceiling (Phillips-type curve).",logrecip:"With β₂ > 0, Y rises first at an increasing then a decreasing rate, approaching e^β₁."}[m];$("ffOut").textContent=info}
$("ffSel").addEventListener("input",run);$("ffB").addEventListener("input",run);run()}
/* ---------- VIF lab ---------- */
{function run(){const r=+$("r23").value;$("r23v").textContent=r.toFixed(2);const v=1/(1-r*r);$("vifOut").innerHTML=`Inflation factor 1/(1 − r₂₃²) = <b class="big">${v.toFixed(2)}</b> · var(β̂₂) is ${v.toFixed(2)} times what it would be with uncorrelated regressors · se is ×${Math.sqrt(v).toFixed(2)}`}$("r23").addEventListener("input",run);run()}
/* ---------- CM lab ---------- */
{function run(){const use=[["PGNP",2,$("cmP").checked],["FLR",1,$("cmF").checked],["TFR",3,$("cmT").checked]].filter(u=>u[2]);
if(!use.length){$("cmOut").textContent="Choose at least one regressor.";return}const X=CMD.map(r=>[1].concat(use.map(u=>r[u[1]]))),y=CMD.map(r=>r[0]);const o=ols(X,y);
const names=["Intercept"].concat(use.map(u=>u[0]));const tc=tinv(0.975,o.n-o.k);
let h="<table><tr><th class='l'>Variable</th><th>β̂</th><th>se</th><th>t</th><th>p</th></tr>"+names.map((nm,i)=>`<tr><td class='l'>${nm}</td><td>${o.beta[i].toPrecision(6)}</td><td>${o.se[i].toPrecision(4)}</td><td>${fx(o.t[i],3)}</td><td>${fx(2*(1-tcdf(Math.abs(o.t[i]),o.n-o.k)),4)}</td></tr>`).join("")+"</table>";
h+=`R² = <b>${fx(o.R2)}</b> · adjusted R² = <b>${fx(o.aR2)}</b> · F(${o.k-1}, ${o.n-o.k}) = <b>${fx(o.F,3)}</b> · RSS = ${fx(o.rss,1)} · σ̂² = ${fx(o.s2,2)} · t crit 5% = ${fx(tc,3)}`;$("cmOut").innerHTML=h}
["cmP","cmF","cmT"].forEach(i=>$(i).addEventListener("input",run));run()}
/* ---------- F from R2 ---------- */
{function run(){const R=+$("fR").value,n=+$("fN").value,k=+$("fK").value;if(!(k>1&&n>k&&R>=0&&R<1)){$("fOut").textContent="Need 0 ≤ R² < 1 and n > k > 1.";return}
const F=(R/(k-1))/((1-R)/(n-k)),c=finv(0.95,k-1,n-k),p=1-fcdf(F,k-1,n-k),aR=1-(1-R)*(n-1)/(n-k);
$("fOut").innerHTML=`F(${k-1}, ${n-k}) = (${R}/${k-1}) / ((1−${R})/${n-k}) = <b class="big">${fx(F,3)}</b><br>5% critical value = ${fx(c,3)} · p = ${fx(p,6)} · adjusted R² = ${fx(aR)}<br><b>${F>c?"Reject H₀: the slopes are jointly significant.":"Do not reject H₀."}</b>`}["fR","fN","fK"].forEach(i=>$(i).addEventListener("input",run));run()}
/* ---------- Chow lab ---------- */
{function run(){const R=+$("cR").value,a=+$("c1").value,b=+$("c2").value,n1=+$("cn1").value,n2=+$("cn2").value,k=+$("ck").value;const ur=a+b,df=n1+n2-2*k;
if(!(df>0&&ur>0&&k>0)){$("chowOut").textContent="Check the inputs.";return}const F=((R-ur)/k)/(ur/df),c5=finv(0.95,k,df),c1=finv(0.99,k,df),p=1-fcdf(F,k,df);
$("chowOut").innerHTML=`RSS_UR = ${fx(a,3)} + ${fx(b,3)} = ${fx(ur,3)} (df ${df})<br>F = [(${fx(R,2)} − ${fx(ur,2)})/${k}] / [${fx(ur,2)}/${df}] = <b class="big">${fx(F,3)}</b><br>Critical F(${k}, ${df}): 5% = ${fx(c5,3)}, 1% = ${fx(c1,3)} · p = ${fx(p,5)}<br><b>${F>c5?"Reject structural stability: the regressions differ.":"No evidence of a structural change."}</b>`}["cR","c1","c2","cn1","cn2","ck"].forEach(i=>$(i).addEventListener("input",run));run()}
/* ---------- dummy lab ---------- */
{let mode=1;const svg=$("dumSvg");
function run(){const X=WX,Y=WY,D=WD;let rows,names;if(mode===1){rows=D.map(d=>[1,d]);names=["Intercept","D (male)"]}else if(mode===2){rows=D.map((d,i)=>[1,d,X[i]]);names=["Intercept","D (male)","Experience X"]}else{rows=D.map((d,i)=>[1,d,X[i],d*X[i]]);names=["Intercept","D (male)","Experience X","D·X"]}
const o=ols(rows,Y);const f=frame(svg,[0,24],[800,4000],{xt:[0,5,10,15,20],yt:[1000,2000,3000,4000],xl:"Experience (years)",yl:"Monthly wage",L:62});
X.forEach((x,i)=>el("circle",{cx:f.sx(x),cy:f.sy(Y[i]),r:4.5,fill:D[i]?"#2f7de1":"#ef7d00",opacity:0.8},svg));
const b=o.beta;const ln=(i0,sl,col,lab)=>{el("line",{x1:f.sx(0),y1:f.sy(i0),x2:f.sx(24),y2:f.sy(i0+sl*24),stroke:col,"stroke-width":3},svg);txt(svg,f.sx(23.5),f.sy(i0+sl*24)-6,lab,{"text-anchor":"end","font-weight":800,fill:col})};
if(mode===1){ln(b[0]+b[1],0,"#2f7de1","men");ln(b[0],0,"#ef7d00","women")}else if(mode===2){ln(b[0]+b[1],b[2],"#2f7de1","men");ln(b[0],b[2],"#ef7d00","women")}else{ln(b[0]+b[1],b[2]+b[3],"#2f7de1","men");ln(b[0],b[2],"#ef7d00","women")}
let h=names.map((n,i)=>`${n}: <b>${fx(b[i],3)}</b> (t = ${fx(o.t[i],3)})`).join("<br>")+`<br>R² = ${fx(o.R2,3)} · F = ${fx(o.F,3)}`;
h+=mode===1?`<br>Women's mean = ${fx(b[0],3)}; men's mean = ${fx(b[0]+b[1],3)}; the gap is β̂₂.`:mode===2?`<br>Parallel lines: same slope ${fx(b[2],3)}, intercepts ${fx(b[0],3)} (women) and ${fx(b[0]+b[1],3)} (men).`:`<br>Different slopes: women ${fx(b[2],3)}, men ${fx(b[2]+b[3],3)}. The D·X coefficient is the differential slope.`;$("dumOut").innerHTML=h}
[["dm1",1],["dm2",2],["dm3",3]].forEach(([id,m])=>$(id).addEventListener("click",()=>{mode=m;["dm1","dm2","dm3"].forEach(j=>$(j).classList.toggle("on",j===id));run()}));run()}
/* ---------- four cases ---------- */
{const svg=$("chowSvg");svg.innerHTML="";const cases=[["Coincident",[0,0.5],[0,0.5]],["Parallel",[0,0.5],[25,0.5]],["Concurrent",[10,0.3],[10,0.75]],["Dissimilar",[0,0.7],[35,0.25]]];
cases.forEach(([nm,a,b],i)=>{const ox=(i%2)*200+10,oy=Math.floor(i/2)*115+8,w=180,h=90;el("rect",{x:ox,y:oy,width:w,height:h+16,rx:10,fill:"none",stroke:"var(--line)"},svg);
const sx=x=>ox+15+x*1.5,sy=y=>oy+h-y*0.9;el("line",{x1:sx(0),y1:sy(a[0]),x2:sx(100),y2:sy(a[0]+a[1]*100),stroke:"#00897b","stroke-width":3},svg);el("line",{x1:sx(0),y1:sy(b[0]),x2:sx(100),y2:sy(b[0]+b[1]*100),stroke:"#ef7d00","stroke-width":3,"stroke-dasharray":i===0?"8 6":"0"},svg);txt(svg,ox+w/2,oy+h+12,nm,{"text-anchor":"middle","font-weight":800})})}
}};})();
