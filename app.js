/* ============================================================
   Portfolio — App Logic
   Data (subjects, topics, projects), rendering, overlays and hash routing
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     DATA — MFML Concept Groups & Topics
     All groups use the subject-level accent (lavender)
     ---------------------------------------------------------- */
  const MFML_CONCEPTS = [
    {
      id: 'linear-algebra',
      title: 'Linear Algebra',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
      topics: [
        {
          title: 'Linear Systems & Matrix Operations',
          notes: 'A linear system is Ax = b. It is consistent when b lies in the column space of A. Row reduction reveals whether there are no solutions, one solution, or infinitely many. Matrix multiplication composes linear maps: order matters (AB \u2260 BA in general).',
          formulas: [
            '\\(\\mathbf{x} = A^{-1}\\mathbf{b}\\)',
            '\\(\\mathbf{z} = (AB)\\mathbf{x}\\)',
          ],
          interactive: { file: 'lecture-01-matrix-composition.html', label: 'Matrix Composition' },
          tags: ['Three.js', 'MathJax'],
        },
        {
          title: 'Vector Spaces, Basis, Rank & Subspaces',
          notes: 'A vector space is closed under addition and scalar multiplication. A basis is a linearly independent spanning set; its size is the dimension. The four fundamental subspaces are Col(A), Null(A), Row(A), and Null(A\u1d40).',
          formulas: [
            '\\(\\operatorname{rank}(A) + \\operatorname{nullity}(A) = n\\)',
          ],
          interactive: { file: 'lecture-02-four-fundamental-subspaces.html', label: 'Four Fundamental Subspaces' },
          tags: ['Subspaces', 'MathJax'],
        },
        {
          title: 'Norms, Inner Products & Orthogonality',
          notes: 'Distance is \u2016x \u2212 y\u2016. The inner product gives the angle between vectors; orthogonality means x\u1d40y = 0. Projection of x onto u scales u by the component of x along u.',
          formulas: [
            '\\(\\|\\mathbf{x}\\|_2 = \\sqrt{\\mathbf{x}^T\\mathbf{x}}\\)',
            '\\(\\cos\\theta = \\frac{\\mathbf{x}^T\\mathbf{y}}{\\|\\mathbf{x}\\|\\,\\|\\mathbf{y}\\|}\\)',
            '\\(\\operatorname{proj}_{\\mathbf{u}}\\mathbf{x} = \\frac{\\mathbf{x}^T\\mathbf{u}}{\\mathbf{u}^T\\mathbf{u}}\\,\\mathbf{u}\\)',
          ],
          interactive: { file: 'lecture-03-linear-transformations.html', label: 'Linear Transformations' },
          tags: ['Three.js', 'Geometry'],
        },
        {
          title: 'Determinants, Eigenvalues & PD Matrices',
          notes: 'det(A) is the signed volume-scaling factor; A is invertible iff det(A) \u2260 0. Trace equals the sum of eigenvalues; determinant equals their product. A symmetric matrix is positive definite when x\u1d40Ax > 0 for all nonzero x.',
          formulas: [
            '\\(A\\mathbf{v} = \\lambda\\mathbf{v}\\)',
            '\\(\\operatorname{tr}(A) = \\sum_i \\lambda_i\\)',
            '\\(A = LL^T\\) (Cholesky)',
          ],
          interactive: null,
          tags: ['Theory'],
        },
        {
          title: 'Matrix Decompositions & Approximation',
          notes: 'Eigen-decomposition: A = Q\u039bQ\u207b\u00b9. SVD: A = U\u03a3V\u1d40 decomposes into orthogonal input-output directions. The best rank-k approximation minimises Frobenius error (Eckart\u2013Young). QR and LU support efficient linear solves.',
          formulas: [
            '\\(A = U\\Sigma V^T\\)',
            '\\(A_k = U_k \\Sigma_k V_k^T\\)',
          ],
          interactive: { file: 'lecture-05-matrix-decompositions.html', label: 'Matrix Decompositions Lab' },
          tags: ['SVD', 'PCA', 'MathJax'],
        },
      ],
    },
    {
      id: 'differentiation',
      title: 'Differentiation & Local Geometry',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
      topics: [
        {
          title: 'Derivatives, Partials & Gradients',
          notes: 'The gradient \u2207f points in the direction of steepest increase; \u2212\u2207f is steepest decrease. A directional derivative is \u2207f\u1d40u for unit u. Essential rules: \u2207(a\u1d40x) = a, \u2207(x\u1d40x) = 2x, and the chain rule multiplies local derivatives along a composition.',
          formulas: [
            '\\(\\nabla f(\\mathbf{x}) = \\bigl[\\tfrac{\\partial f}{\\partial x_1}, \\ldots, \\tfrac{\\partial f}{\\partial x_n}\\bigr]^T\\)',
            '\\(D_{\\mathbf{u}}f = \\nabla f^T \\mathbf{u}\\)',
          ],
          interactive: null,
          tags: ['Theory'],
        },
        {
          title: 'Matrix Gradients & Backpropagation',
          notes: 'Keep shapes explicit \u2014 \u2207\u2093f has the same shape as x. Backpropagation applies the chain rule in reverse through a computation graph, reusing intermediate derivatives for efficient parameter gradient computation.',
          formulas: [
            '\\(\\nabla_{\\mathbf{x}}(\\mathbf{x}^T A\\mathbf{x}) = (A + A^T)\\mathbf{x}\\)',
          ],
          interactive: null,
          tags: ['Theory'],
        },
        {
          title: 'Hessian, Taylor Approximation & Extrema',
          notes: 'The Hessian H(x) contains second partial derivatives and describes local curvature. At a stationary point (\u2207f = 0): PD Hessian \u2192 local min, ND Hessian \u2192 local max, indefinite \u2192 saddle.',
          formulas: [
            '\\(f(\\mathbf{x}) \\approx f(\\mathbf{x}_0) + \\nabla f^T(\\mathbf{x}-\\mathbf{x}_0) + \\tfrac{1}{2}(\\mathbf{x}-\\mathbf{x}_0)^T H (\\mathbf{x}-\\mathbf{x}_0)\\)',
          ],
          interactive: null,
          tags: ['Theory'],
        },
      ],
    },
    {
      id: 'optimization',
      title: 'Optimization for ML',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
      topics: [
        {
          title: 'Gradient Descent & Continuous Optimization',
          notes: 'GD updates parameters by subtracting \u03b7\u2207J. Too small \u03b7 \u2192 slow; too large \u2192 oscillation/divergence. Feature scaling improves conditioning. For convex objectives every local minimum is global.',
          formulas: [
            '\\(\\boldsymbol{\\theta}_{t+1} = \\boldsymbol{\\theta}_t - \\eta\\,\\nabla J(\\boldsymbol{\\theta}_t)\\)',
          ],
          interactive: { file: 'lecture-09-gradient-descent-basics.html', label: 'Gradient Descent Basics' },
          extras: [
            { file: 'lecture-09-gradient-descent-in-nature.html', label: 'GD in Nature' },
            { file: 'lecture-09-neural-network-gradient-descent.html', label: 'Neural Net GD' },
          ],
          tags: ['Optimisation', 'Interactive'],
        },
        {
          title: 'Stochastic Optimization & Generalization',
          notes: 'Batch GD uses all examples; SGD uses one; mini-batch uses a subset. Stochastic gradients are noisy but cheaper. Standardization: x\u2032 = (x \u2212 \u03bc)/\u03c3. A widening train-vs-val gap signals overfitting.',
          formulas: [
            "\\(x' = \\frac{x - \\mu}{\\sigma}\\)",
          ],
          interactive: { file: 'lecture-10-optimization-geometry.html', label: 'Optimization Geometry' },
          extras: [
            { file: 'lecture-10-overfitting-and-optimization.html', label: 'Overfitting & Optimization' },
          ],
          tags: ['SGD', 'Geometry'],
        },
        {
          title: 'Momentum & Adaptive Optimizers',
          notes: 'Momentum accumulates velocity to reduce zig-zagging. AdaGrad scales steps by accumulated squared gradients. RMSProp uses exponential moving averages. Adam combines momentum (1st moment) and RMSProp scaling (2nd moment) with bias correction.',
          formulas: [
            '\\(\\mathbf{v}_{t+1} = \\beta\\mathbf{v}_t + \\nabla J(\\boldsymbol{\\theta}_t)\\)',
            '\\(\\boldsymbol{\\theta}_{t+1} = \\boldsymbol{\\theta}_t - \\eta\\,\\mathbf{v}_{t+1}\\)',
          ],
          interactive: { file: 'lecture-11-momentum-gradient-descent.html', label: 'Momentum GD' },
          tags: ['Momentum', 'Three.js'],
        },
      ],
    },
    {
      id: 'pca',
      title: 'Principal Component Analysis',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
      topics: [
        {
          title: 'PCA: Variance, Projection & Low-Rank Representation',
          notes: 'Center data first: Xc = X \u2212 1\u03bc\u1d40. The first principal direction w\u2081 maximises projected variance. Projection onto k components: Z = XcWk; reconstruction: X\u0302 = ZWk\u1d40 + 1\u03bc\u1d40. Explained-variance ratio for component i: \u03bbi / \u03a3\u2c7c\u03bbj.',
          formulas: [
            '\\(C = \\tfrac{1}{n}X_c^T X_c\\)',
            '\\(\\max_{\\|\\mathbf{w}\\|=1} \\mathbf{w}^T C \\mathbf{w}\\)',
            '\\(Z = X_c W_k\\)',
          ],
          interactive: { file: 'lecture-12-pca-maximizing-variance.html', label: 'PCA: Maximizing Variance' },
          extras: [
            { file: 'lecture-13-pca-in-practice.html', label: 'PCA in Practice' },
          ],
          tags: ['PCA', 'Variance'],
        },
      ],
    },
    {
      id: 'svm',
      title: 'SVMs & Constrained Optimization',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
      topics: [
        {
          title: 'Constraints, KKT Conditions & Duality',
          notes: 'For min f(x) subject to g\u1d62(x) \u2264 0 and h\u2c7c(x) = 0, the Lagrangian includes multipliers \u03b1\u1d62 \u2265 0. KKT conditions: primal feasibility, dual feasibility, complementary slackness \u03b1\u1d62g\u1d62 = 0, and stationarity \u2207L = 0.',
          formulas: [
            '\\(\\mathcal{L} = f + \\sum_i \\alpha_i g_i + \\sum_j \\beta_j h_j\\)',
            '\\(\\alpha_i g_i(\\mathbf{x}) = 0\\)',
          ],
          interactive: { file: 'lecture-14-kkt-slater-duality.html', label: 'KKT, Slater & Duality' },
          tags: ['KKT', 'Duality'],
        },
        {
          title: 'Linear SVM & Maximum-Margin Classifier',
          notes: 'A separating hyperplane is w\u1d40x + b = 0. Its geometric margin is inversely proportional to \u2016w\u2016. Soft-margin SVM permits violations via slack variables \u03be\u1d62. Support vectors are the points that determine the boundary.',
          formulas: [
            '\\(\\min_{\\mathbf{w},b} \\tfrac{1}{2}\\|\\mathbf{w}\\|^2 + C\\sum_i \\xi_i\\)',
            '\\(y_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\geq 1 - \\xi_i\\)',
          ],
          interactive: { file: 'lecture-15-svm-margin.html', label: 'SVM Margin' },
          tags: ['SVM', 'Margin'],
        },
        {
          title: 'Nonlinear SVMs & Kernels',
          notes: 'When data aren\'t linearly separable, map them implicitly to a feature space \u03c6(x). The kernel trick replaces inner products with K(x, z) = \u03c6(x)\u1d40\u03c6(z), avoiding explicit high-dimensional features. Common kernels: polynomial and RBF.',
          formulas: [
            '\\(K(\\mathbf{x},\\mathbf{z}) = (\\mathbf{x}^T\\mathbf{z} + c)^d\\)',
            '\\(K(\\mathbf{x},\\mathbf{z}) = \\exp(-\\gamma\\|\\mathbf{x}-\\mathbf{z}\\|^2)\\)',
          ],
          interactive: null,
          tags: ['Theory'],
        },
      ],
    },
  ];

  /* ----------------------------------------------------------
     DATA — ML Concept Groups & Topics
     All groups use the subject-level accent (teal)
     ---------------------------------------------------------- */
  const ML_CONCEPTS = [
    {
      id: 'ml-foundations',
      title: 'Foundations & Data Pipeline',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
      topics: [
        {
          title: 'What Machine Learning Is & Types of Learning',
          notes: 'An ML system improves at a task T using experience E, measured by performance P. Supervised learning uses labelled input\u2013target pairs; unsupervised learning finds structure without labels; reinforcement learning maximises long-term reward from actions. The central goal is generalisation: good predictions on unseen data, not just the training set.',
          formulas: [],
          interactive: { file: 'ml-01-learning-paradigms.html', label: 'Learning Paradigms Lab' },
          tags: ['Interactive', 'Paradigms'],
        },
        {
          title: 'Designing a Learning System & Its Limits',
          notes: 'Choose the training experience, target function, representation (linear, tree, probabilistic), and algorithm. Common challenges include missing values, noisy labels, data leakage, class imbalance, changing distributions, high dimensionality, and weak interpretability.',
          formulas: [],
          interactive: null,
          tags: ['Theory'],
        },
        {
          title: 'ML Workflow, Preprocessing & Imbalance',
          notes: 'Split data into train/validation/test before model selection. Standardise features using training-set statistics only. For imbalanced classes, use class weights, threshold tuning, or resampling inside the training portion. Choose metrics that expose minority-class performance: precision, recall, F1, PR-AUC.',
          formulas: [
            '\\(D = D_{\\text{train}} \\cup D_{\\text{val}} \\cup D_{\\text{test}}\\)',
            "\\(x' = \\frac{x - \\mu}{\\sigma}\\)",
          ],
          interactive: { file: 'ml-02-workflow-preprocessing.html', label: 'Workflow & Imbalance Lab' },
          tags: ['Interactive', 'Data Pipeline'],
        },
      ],
    },
    {
      id: 'ml-regression',
      title: 'Linear Regression',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
      topics: [
        {
          title: 'Regression Model & Squared-Error Objective',
          notes: 'A linear regression model predicts a real number: \u0177 = w\u1d40x. The intercept w\u2080 is included by setting x\u2080 = 1. Ordinary least squares minimises the sum of squared residuals. Squaring makes large errors count more heavily; under Gaussian noise, this equals MLE.',
          formulas: [
            '\\(\\hat y = \\mathbf{w}^T\\mathbf{x}\\)',
            '\\(J(\\mathbf{w}) = \\frac{1}{2n}\\sum_{i=1}^{n}(y_i - \\mathbf{w}^T\\mathbf{x}_i)^2\\)',
          ],
          interactive: { file: 'ml-03-linear-regression.html#fit', label: 'Fit It By Hand' },
          tags: ['Interactive', 'Least Squares'],
        },
        {
          title: 'Normal Equation & Gradient Descent',
          notes: 'When X\u1d40X is invertible, the closed-form solution is \u0175 = (X\u1d40X)\u207b\u00b9X\u1d40y. For large or ill-conditioned problems, gradient descent updates weights iteratively: w \u2190 w \u2212 \u03b7\u2207J. Batch GD uses all examples; SGD uses one; mini-batch is the practical default.',
          formulas: [
            '\\(\\hat{\\mathbf{w}} = (X^TX)^{-1}X^T\\mathbf{y}\\)',
            '\\(\\mathbf{w}_{t+1} = \\mathbf{w}_t - \\eta\\nabla J(\\mathbf{w}_t)\\)',
            '\\(\\nabla J = -\\frac{1}{n}X^T(\\mathbf{y} - X\\mathbf{w})\\)',
          ],
          interactive: { file: 'ml-03-linear-regression.html#surface', label: 'The Loss Bowl' },
          extras: [
            { file: 'ml-03-linear-regression.html#variants', label: 'Batch vs SGD vs Mini-batch' },
          ],
          tags: ['Interactive', 'Gradient Descent'],
        },
        {
          title: 'Basis Functions, Bias\u2013Variance & Regularisation',
          notes: 'A linear model can capture curves by using transformed features \u03c6\u2c7c(x). Bias is systematic error from a model too restricted; variance is sensitivity to which training sample was drawn. Ridge (L2) shrinks weights smoothly; Lasso (L1) can zero them for feature selection. Choose \u03bb via validation.',
          formulas: [
            '\\(\\mathbb{E}[(y-\\hat f)^2] = \\text{bias}^2 + \\text{variance} + \\text{noise}\\)',
            '\\(J_{\\text{ridge}} = J + \\lambda\\sum_{j} w_j^2\\)',
            '\\(J_{\\text{lasso}} = J + \\lambda\\sum_{j} |w_j|\\)',
          ],
          interactive: { file: 'ml-04-bias-variance-regularisation.html#bv', label: 'Bias vs Variance' },
          extras: [
            { file: 'ml-04-bias-variance-regularisation.html#basis', label: 'Basis Functions' },
            { file: 'ml-04-bias-variance-regularisation.html#reg', label: 'Ridge Regularisation' },
            { file: 'ml-04-bias-variance-regularisation.html#curve', label: 'The U-Curve' },
          ],
          tags: ['Interactive', 'Regularisation'],
        },
      ],
    },
    {
      id: 'ml-classification',
      title: 'Classification',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
      topics: [
        {
          title: 'Discriminants, Decision Theory & Probabilities',
          notes: 'A discriminant function assigns a score to each class; predict the class with the best score. In probabilistic classification, choose the class with the largest posterior. If mistake costs differ, choose the class with minimum expected risk, not just highest probability.',
          formulas: [
            '\\(\\hat c = \\arg\\max_c P(C=c \\mid \\mathbf{x})\\)',
          ],
          interactive: null,
          tags: ['Theory'],
        },
        {
          title: 'Logistic Regression & Log Loss',
          notes: 'A linear score passed through the sigmoid gives a probability: p(y=1|x) = \u03c3(w\u1d40x). The decision boundary at threshold 0.5 is w\u1d40x = 0. Cross-entropy loss heavily penalises confident wrong predictions. The gradient has a clean error form: (1/n)X\u1d40(p \u2212 y).',
          formulas: [
            '\\(\\sigma(z) = \\frac{1}{1+e^{-z}}\\)',
            '\\(J = -\\frac{1}{n}\\sum[y_i\\log p_i + (1-y_i)\\log(1-p_i)]\\)',
          ],
          interactive: { file: 'ml-05-logistic-softmax.html#sigmoid', label: 'The Sigmoid' },
          extras: [
            { file: 'ml-05-logistic-softmax.html#loss', label: 'Cross-Entropy Loss' },
            { file: 'ml-05-logistic-softmax.html#boundary', label: 'Train a Classifier' },
          ],
          tags: ['Interactive', 'Sigmoid'],
        },
        {
          title: 'Multiclass Classification & Softmax',
          notes: 'One-vs-rest fits one binary classifier per class. Softmax regression normalises scores into probabilities that sum to one. Multiclass cross-entropy is the negative log probability of the true class.',
          formulas: [
            '\\(P(y=k \\mid \\mathbf{x}) = \\frac{e^{z_k}}{\\sum_{j=1}^{K} e^{z_j}}\\)',
          ],
          interactive: { file: 'ml-05-logistic-softmax.html#softmax', label: 'Softmax Playground' },
          tags: ['Interactive', 'Softmax'],
        },
      ],
    },
    {
      id: 'ml-trees',
      title: 'Decision Trees',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>',
      topics: [
        {
          title: 'Entropy, Information Gain & Splitting',
          notes: 'A decision tree asks feature-based questions, sending examples down branches to leaf predictions. Entropy H(S) measures class uncertainty: pure nodes have H = 0. Information gain is the parent entropy minus weighted child entropy. Choose the split with the highest gain.',
          formulas: [
            '\\(H(S) = -\\sum_{k} p_k \\log_2 p_k\\)',
            '\\(IG(S,A) = H(S) - \\sum_v \\frac{|S_v|}{|S|} H(S_v)\\)',
          ],
          interactive: { file: 'ml-06-decision-trees.html#entropy', label: 'Entropy' },
          extras: [
            { file: 'ml-06-decision-trees.html#gain', label: 'Information Gain' },
          ],
          tags: ['Interactive', 'Entropy'],
        },
        {
          title: 'Construction, Overfitting & Pruning',
          notes: 'For continuous features, test thresholds x\u2c7c \u2264 t. Trees can memorise training data. Pre-pruning stops growth early (max depth, min samples). Post-pruning removes branches that don\'t improve validation. A tree split is not proof of causation\u2014only a rule that improved the training objective.',
          formulas: [],
          interactive: { file: 'ml-06-decision-trees.html#grow', label: 'Grow the Tree' },
          tags: ['Interactive', 'Pruning'],
        },
      ],
    },
    {
      id: 'ml-instance',
      title: 'Instance-Based Learning',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
      topics: [
        {
          title: 'k-Nearest Neighbours (k-NN)',
          notes: 'k-NN stores training examples and predicts at query time using the k closest points. For classification, use majority vote; for regression, average targets. Feature scale matters\u2014standardise before using distance. Small k is flexible/noisy; large k is smooth/biased. Choose k by validation.',
          formulas: [
            '\\(d(\\mathbf{x}, \\mathbf{x}\\prime) = \\sqrt{\\sum_{j}(x_j - x_j\\prime)^2}\\)',
          ],
          interactive: { file: 'ml-07-knn-lwr.html#vote', label: 'The k-NN Vote' },
          extras: [
            { file: 'ml-07-knn-lwr.html#regions', label: 'Decision Regions' },
          ],
          tags: ['Interactive', 'k-NN'],
        },
        {
          title: 'Locally Weighted Regression & RBFs',
          notes: 'LWR fits or weights a simple model near the query point using a kernel weight that decays with distance. \u03c4 controls neighbourhood width: small \u03c4 focuses closely; large \u03c4 gives a smoother fit. Radial basis functions create local "bumps" that combine into flexible boundaries.',
          formulas: [
            '\\(w_i(\\mathbf{x}) = \\exp\\left(-\\frac{\\|\\mathbf{x}-\\mathbf{x}_i\\|^2}{2\\tau^2}\\right)\\)',
          ],
          interactive: { file: 'ml-07-knn-lwr.html#lwr', label: 'Locally Weighted Regression' },
          tags: ['Interactive', 'Kernels'],
        },
      ],
    },
    {
      id: 'ml-svm',
      title: 'Support Vector Machines',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
      topics: [
        {
          title: 'Maximum-Margin Linear Classification',
          notes: 'A linear SVM separates two classes with the hyperplane w\u1d40x + b = 0. The margin width is 2/\u2016w\u2016; maximising margin = minimising \u00bd\u2016w\u2016\u00b2. Support vectors are the training examples on or inside the margin\u2014they alone determine the boundary.',
          formulas: [
            '\\(\\min_{\\mathbf{w},b} \\frac{1}{2}\\|\\mathbf{w}\\|^2\\)',
            '\\(y_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\geq 1\\)',
          ],
          interactive: { file: 'ml-08-svm.html#margin', label: 'Maximum Margin' },
          tags: ['Interactive', 'Margin'],
        },
        {
          title: 'Soft Margin, Dual Form & Kernels',
          notes: 'Soft-margin SVM adds slack variables \u03be\u1d62 for misclassified points. High C punishes violations strongly; low C allows more for a wider margin. A kernel K(x,z) = \u03c6(x)\u1d40\u03c6(z) lets the SVM find nonlinear boundaries without computing the high-dimensional mapping explicitly.',
          formulas: [
            '\\(\\min \\frac{1}{2}\\|\\mathbf{w}\\|^2 + C\\sum_i \\xi_i\\)',
            '\\(K(\\mathbf{x},\\mathbf{z}) = \\exp(-\\gamma\\|\\mathbf{x}-\\mathbf{z}\\|^2)\\)',
          ],
          interactive: { file: 'ml-08-svm.html#soft', label: 'Soft Margin & C' },
          extras: [
            { file: 'ml-08-svm.html#kernel', label: 'The Kernel Trick' },
          ],
          tags: ['Interactive', 'Kernel Trick'],
        },
      ],
    },
    {
      id: 'ml-bayesian',
      title: 'Bayesian Learning',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>',
      topics: [
        {
          title: 'Bayes Rule, MLE & MAP',
          notes: 'Bayes rule updates a prior belief using observed data: posterior \u221d likelihood \u00d7 prior. MLE picks parameters maximising P(D|\u03b8). MAP also includes the prior\u2014a Gaussian prior on weights gives an L2-like penalty, linking MAP to ridge regression. Maximise log-likelihood for numerical stability.',
          formulas: [
            '\\(P(h \\mid D) = \\frac{P(D \\mid h)\\,P(h)}{P(D)}\\)',
            '\\(\\hat\\theta_{\\text{MLE}} = \\arg\\max_\\theta P(D \\mid \\theta)\\)',
            '\\(\\hat\\theta_{\\text{MAP}} = \\arg\\max_\\theta P(D \\mid \\theta)P(\\theta)\\)',
          ],
          interactive: { file: 'ml-09-bayesian-learning.html#bayes', label: 'Bayes Rule' },
          extras: [
            { file: 'ml-09-bayesian-learning.html#mlemap', label: 'MLE vs MAP' },
          ],
          tags: ['Interactive', 'Bayes'],
        },
        {
          title: 'Naive Bayes Classifiers',
          notes: 'Naive Bayes assumes features are conditionally independent given the class: P(C|x) \u221d P(C)\u220fP(x\u2c7c|C). The assumption is often false but the classifier works well because it estimates few parameters. Use Laplace smoothing so an unseen feature doesn\'t zero out the class probability.',
          formulas: [
            '\\(P(C \\mid \\mathbf{x}) \\propto P(C)\\prod_{j=1}^{d} P(x_j \\mid C)\\)',
          ],
          interactive: { file: 'ml-09-bayesian-learning.html#naive', label: 'Naive Bayes Spam Filter' },
          tags: ['Interactive', 'Naive Bayes'],
        },
      ],
    },
    {
      id: 'ml-ensembles',
      title: 'Ensemble Methods',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/></svg>',
      topics: [
        {
          title: 'Bagging & Random Forests',
          notes: 'Bagging trains each base model on a bootstrap sample and averages predictions. It mainly reduces variance. ~36.8% of examples are out-of-bag per sample and can estimate performance. Random forests add random feature selection at each split, reducing tree correlation and improving the average.',
          formulas: [],
          interactive: { file: 'ml-10-ensembles.html#bagging', label: 'Bagging & Forests' },
          extras: [
            { file: 'ml-10-ensembles.html#wisdom', label: 'Wisdom of Crowds' },
          ],
          tags: ['Interactive', 'Bagging'],
        },
        {
          title: 'Boosting, AdaBoost & Gradient Boosting',
          notes: 'Boosting builds weak learners sequentially, each focusing on errors left by predecessors. AdaBoost reweights misclassified examples. Gradient boosting fits the next learner to current residuals/negative gradient. XGBoost adds shrinkage, tree-complexity regularisation, and row/column sampling for efficiency.',
          formulas: [],
          interactive: { file: 'ml-10-ensembles.html#boost', label: 'AdaBoost' },
          extras: [
            { file: 'ml-10-ensembles.html#gboost', label: 'Gradient Boosting' },
          ],
          tags: ['Interactive', 'Boosting'],
        },
      ],
    },
    {
      id: 'ml-unsupervised',
      title: 'Unsupervised Learning',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="7.5" r="3.5"/><circle cx="16.5" cy="16.5" r="3.5"/><circle cx="18" cy="6" r="2"/><circle cx="6" cy="18" r="2"/></svg>',
      topics: [
        {
          title: 'k-Means Clustering',
          notes: 'k-means partitions data into K clusters by alternating: assign each point to its nearest centroid, then replace each centroid with the cluster mean. The objective decreases each cycle but can converge to a local optimum\u2014use multiple initialisations. It prefers compact, spherical clusters.',
          formulas: [
            '\\(\\min \\sum_{k=1}^{K}\\sum_{\\mathbf{x}_i \\in C_k} \\|\\mathbf{x}_i - \\boldsymbol{\\mu}_k\\|^2\\)',
          ],
          interactive: { file: 'ml-11-clustering.html#kmeans', label: 'k-Means Stepper' },
          extras: [
            { file: 'ml-11-clustering.html#elbow', label: 'Choosing k' },
          ],
          tags: ['Interactive', 'Clustering'],
        },
        {
          title: 'Gaussian Mixture Models & EM',
          notes: 'A GMM uses Gaussian components with weights \u03c0\u2096, means \u03bc\u2096, and covariances \u03a3\u2096. Each point gets a soft responsibility \u03b3\u1d62\u2096. EM alternates: E-step computes responsibilities; M-step updates parameters. EM increases log-likelihood each iteration but may converge to a local optimum.',
          formulas: [
            '\\(p(\\mathbf{x}) = \\sum_{k=1}^{K} \\pi_k\\,\\mathcal{N}(\\mathbf{x} \\mid \\boldsymbol{\\mu}_k, \\Sigma_k)\\)',
            '\\(\\boldsymbol{\\mu}_k = \\frac{\\sum_i \\gamma_{ik}\\mathbf{x}_i}{\\sum_i \\gamma_{ik}}\\)',
          ],
          interactive: { file: 'ml-11-clustering.html#gmm', label: 'GMM & EM' },
          tags: ['Interactive', 'EM'],
        },
      ],
    },
    {
      id: 'ml-evaluation',
      title: 'Evaluation & Responsible ML',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
      topics: [
        {
          title: 'Classification & Regression Metrics',
          notes: 'Accuracy is useful only when class prevalence and error costs make it meaningful. Precision asks: of predicted positives, how many were correct? Recall asks: of actual positives, how many were found? F1 balances both. ROC curves plot TPR vs FPR; PR curves are more informative for rare classes. MSE penalises large errors; MAE keeps target units.',
          formulas: [
            '\\(\\text{precision} = \\frac{TP}{TP+FP}\\)',
            '\\(\\text{recall} = \\frac{TP}{TP+FN}\\)',
            '\\(F_1 = 2\\frac{\\text{prec} \\cdot \\text{rec}}{\\text{prec} + \\text{rec}}\\)',
          ],
          interactive: { file: 'ml-12-evaluation.html#confusion', label: 'Threshold & Confusion' },
          extras: [
            { file: 'ml-12-evaluation.html#roc', label: 'ROC & AUC' },
            { file: 'ml-12-evaluation.html#pr', label: 'Precision–Recall' },
            { file: 'ml-12-evaluation.html#cv', label: 'Cross-Validation' },
          ],
          tags: ['Interactive', 'Metrics'],
        },
        {
          title: 'Fairness, Accountability & Interpretability',
          notes: 'A model can be accurate overall yet harm a subgroup. Fairness measures can conflict: equal selection rate, equal TPR, and calibration cannot all hold when base rates differ. Removing a protected attribute doesn\'t remove bias\u2014other features can be proxies. Document intended use, limits, and per-group performance.',
          formulas: [],
          interactive: null,
          tags: ['Theory'],
        },
      ],
    },
  ];

  /* ----------------------------------------------------------
     DATA — SEML Concept Groups & Topics
     All groups use the subject-level accent (orange)
     ---------------------------------------------------------- */
  const SEML_CONCEPTS = [
    {
      id: 'seml-requirements',
      title: 'Requirements & Quality Attributes',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
      topics: [
        {
          title: 'GR4ML Goal Requirements & Soft-Goal Trade-offs',
          notes: 'ML requirements are probabilistic: state acceptable error (e.g. recall \u2265 0.9), not exact behaviour. GR4ML links business goals to an analytics design view where an analytics goal (oval) is performed by algorithms (hexagons) that help (+) or hurt (\u2212) soft goals (clouds) such as interpretability, latency, robustness to missing data and accuracy. Weighting the soft goals makes the algorithm trade-off explicit \u2014 crucial in regulated domains like lending and healthcare.',
          formulas: [
            '\\(\\text{fit}(a) = \\frac{\\sum_i w_i\\, s_{a,i}}{\\sum_i w_i}\\)',
          ],
          interactive: { file: 'Subject_2_SEML/interactive/seml-gr4ml-quality-attributes.html?v=2026-10-06', label: 'GR4ML Trade-off Visualizer' },
          tags: ['GR4ML', 'Soft Goals', 'NFRs'],
        },
      ],
    },
    {
      id: 'seml-rag',
      title: 'Retrieval Augmented Generation',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
      topics: [
        {
          title: 'RAG Pipeline — From Documents to Intelligent Answers',
          notes: 'RAG grounds LLMs in external knowledge by retrieving relevant context at query time. The ingestion phase chunks documents, converts them to embeddings via an encoder model, and indexes them in a vector database. At query time the same encoder embeds the user question, cosine similarity retrieves the top-k chunks, and these are injected into the LLM prompt as context — preventing hallucinations and enabling up-to-date responses without retraining.',
          formulas: [
            '\\(\\text{similarity}(\\mathbf{q}, \\mathbf{d}) = \\frac{\\mathbf{q}^T\\mathbf{d}}{\\|\\mathbf{q}\\|\\,\\|\\mathbf{d}\\|}\\)',
          ],
          interactive: { file: 'Rag_illustration/index.html', label: 'RAG Pipeline Interactive' },
          tags: ['RAG', 'LLM', 'Embeddings', 'Vector DB'],
        },
      ],
    },
    {
      id: 'seml-patterns',
      title: 'Architecture Patterns — CQRS & Pipe-and-Filter',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="6" height="6" rx="1"/><rect x="16" y="3" width="6" height="6" rx="1"/><rect x="9" y="15" width="6" height="6" rx="1"/><path d="M8 6h8M5 9v3a3 3 0 0 0 3 3h1M19 9v3a3 3 0 0 1-3 3h-1"/></svg>',
      topics: [
        {
          title: 'CQRS & Pipe-and-Filter RAG Architecture',
          notes: 'Command-Query Separation (Meyer): a method either changes state or returns data. CQRS (Greg Young) applies this at system scale \u2014 separate write and read models, often separate stores, so read-heavy traffic (70\u201380% reads) scales independently of bulk ingestion. Pipe-and-filter chains independent, replaceable filters (extract \u2192 chunk \u2192 embed \u2192 index; embed query \u2192 search \u2192 top-k \u2192 prompt \u2192 LLM). Trade-off: eventual consistency between the write store and the read replica.',
          formulas: [
            '\\(\\text{sim}(\\mathbf{q}, \\mathbf{d}) = \\frac{\\mathbf{q}^T\\mathbf{d}}{\\|\\mathbf{q}\\|\\,\\|\\mathbf{d}\\|}\\)',
          ],
          interactive: { file: 'Subject_2_SEML/interactive/seml-cqrs-pipe-filter.html?v=2026-10-06', label: 'CQRS & Pipe-and-Filter Simulator' },
          tags: ['CQRS', 'Pipe-and-Filter', 'RAG'],
        },
      ],
    },
    {
      id: 'seml-microservices',
      title: 'Microservices & Communication',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8"/></svg>',
      topics: [
        {
          title: 'Patient Deterioration System — Sync vs Async Microservices',
          notes: 'Case study: an API Gateway routes each API to the service that owns it (/patients, /predictions, /alerts, /audit). For a prediction, the Prediction Service orchestrates the workflow over gRPC \u2014 Patient Service validates and stores the vitals, Feature Service builds features (cached in Redis), ML Inference scores them with the model from the registry \u2014 then applies risk thresholds and responds synchronously. Alerts, audit and logging consume Kafka events asynchronously, and monitoring uses a separate telemetry channel.',
          formulas: [
            '\\(T_{\\text{response}} = \\sum_{i\\,\\in\\,\\text{sync path}} t_i\\)',
          ],
          interactive: { file: 'Subject_2_SEML/interactive/seml-microservices-patient-system.html?v=2026-10-06', label: 'Microservices Architecture Explainer' },
          tags: ['API Gateway', 'Kafka', 'REST/gRPC', 'Event-driven'],
        },
      ],
    },
    {
      id: 'seml-saga',
      title: 'Distributed Transactions — SAGA',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/></svg>',
      topics: [
        {
          title: 'SAGA Pattern — Orchestration, Choreography & Compensation',
          notes: 'With a database per service there is no global ACID transaction, and two-phase commit blocks across the network. A saga runs one local transaction per service; if step k fails, compensating transactions undo steps k\u22121 \u2026 1 in reverse order. Name compensations verb + noun (refundPayment(), cancelHotelBooking(), rollbackModelTraining()) and make them idempotent. Orchestration uses a central state machine; choreography reacts to events on a broker.',
          formulas: [
            '\\(T_1, \\dots, T_k \\text{ fails} \;\\Rightarrow\; C_{k-1}, \\dots, C_1\\)',
          ],
          interactive: { file: 'Subject_2_SEML/interactive/seml-saga-transactions.html?v=2026-10-06', label: 'SAGA Compensation Simulator' },
          tags: ['SAGA', 'Compensation', 'Event-driven'],
        },
      ],
    },
    {
      id: 'seml-agentic',
      title: 'Agentic AI, OOP & Profiling',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"/><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/></svg>',
      topics: [
        {
          title: 'OOP for Agentic AI — the Collaborative Crew',
          notes: 'Structure LLM agents with OOP: an abstract Agent base class (abstraction) hides the HTTP call behind ask_llm() and keeps the client and memory private (encapsulation). ValidationAgent and SummaryAgent inherit from it and override execute() (inheritance, polymorphism), while ResearchPaperWorkflow has-a list of agents (composition). Profile before optimising: cProfile finds the slow function, line_profiler the slow line, memory_profiler the leak.',
          formulas: [],
          interactive: { file: 'Subject_2_SEML/interactive/seml-oop-agentic-crew.html?v=2026-10-06', label: 'OOP Crew Playground' },
          tags: ['OOP', 'Agents', 'cProfile'],
        },
      ],
    },
    {
      id: 'seml-mlops-quality',
      title: 'ML Testing & MLOps Quality',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7 15h10"/></svg>',
      topics: [
        {
          title: 'Data Quality Gates & Quarantine',
          notes: 'ML behaviour comes from data, so test the data like code. Records pass through schema, value-range, uniqueness and label-health gates; failures are routed to a quarantine branch for human triage instead of silently entering the feature store. Track the data-quality dimensions: completeness, accuracy/validity, consistency, uniqueness and timeliness.',
          formulas: [],
          interactive: { file: 'Subject_2_SEML/interactive/seml-mlops-quality-ragas.html?v=2026-10-06#gates', label: 'Data Quality Gates' },
          tags: ['Data Quality', 'Quarantine'],
        },
        {
          title: 'Data Drift, Concept Drift & Retraining',
          notes: 'Covariate (data) drift changes P(X) and is detectable without labels using PSI, the KS test or KL divergence. Concept drift changes P(y|X): inputs look the same but performance drops, so it needs ground-truth labels. Crossing a threshold triggers the loop: retrain \u2192 validate against the baseline \u2192 register \u2192 deploy (canary).',
          formulas: [
            '\\(\\text{PSI} = \\sum_i (a_i - e_i)\\ln\\frac{a_i}{e_i}\\)',
          ],
          interactive: { file: 'Subject_2_SEML/interactive/seml-mlops-quality-ragas.html?v=2026-10-06#drift', label: 'Drift Detector' },
          tags: ['Drift', 'PSI', 'Retraining'],
        },
        {
          title: 'RAGAS Evaluation for RAG',
          notes: 'RAGAS evaluates RAG without human labels, using an LLM as judge. Retriever metrics: context precision (relevant chunks ranked high, little noise) and context recall (all needed facts retrieved). Generator metrics: faithfulness (every claim grounded in the context \u2014 the hallucination check) and answer relevance. Low faithfulness \u2192 lower temperature and a stricter prompt; low recall \u2192 tune chunking and top-k.',
          formulas: [
            '\\(\\text{faithfulness} = \\frac{|\\text{supported claims}|}{|\\text{claims in answer}|}\\)',
          ],
          interactive: { file: 'Subject_2_SEML/interactive/seml-mlops-quality-ragas.html?v=2026-10-06#ragas', label: 'RAGAS Evaluator' },
          tags: ['RAGAS', 'LLM Evaluation'],
        },
      ],
    },
    {
      id: 'seml-containers',
      title: 'Containers & Orchestration',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>',
      topics: [
        {
          title: 'Docker Images, Layer Caching & Port Mapping',
          notes: 'The docker client sends commands to the daemon, which builds images as immutable layers and pulls base images from a registry. Order the Dockerfile from least to most frequently changing: copy requirements.txt and pip install before copying the source code, so a code edit reuses the cached 1 GB dependency layer. -p 8080:5000 maps a host port to the container port.',
          formulas: [],
          interactive: { file: 'Subject_2_SEML/interactive/seml-docker-kubernetes.html?v=2026-10-06#docker', label: 'Dockerfile Cache Optimizer' },
          tags: ['Docker', 'Layer Cache'],
        },
        {
          title: 'Kubernetes Architecture & Self-Healing',
          notes: 'The control plane (API server, etcd, scheduler, controller manager) stores the desired state; worker nodes run the kubelet, kube-proxy and pods. A Deployment manages a ReplicaSet, which manages pods (typically one container per pod). When a pod crashes or a node fails, the reconcile loop sees desired \u2260 actual and schedules replacements \u2014 self-healing.',
          formulas: [],
          interactive: { file: 'Subject_2_SEML/interactive/seml-docker-kubernetes.html?v=2026-10-06#k8s', label: 'Kubernetes Self-Healing Lab' },
          tags: ['Kubernetes', 'Self-healing'],
        },
        {
          title: 'Rolling vs Blue-Green Deployments',
          notes: 'A rolling update (the Kubernetes default) replaces pods gradually (4:0 \u2192 3:1 \u2192 \u2026 \u2192 0:4) without extra capacity, but v1 and v2 serve traffic at once and rollback is another rollout. Blue-green keeps two identical environments and flips the router: instant switch and instant rollback, at the cost of double capacity during a release.',
          formulas: [],
          interactive: { file: 'Subject_2_SEML/interactive/seml-docker-kubernetes.html?v=2026-10-06#deploy', label: 'Deployment Strategy Visualizer' },
          tags: ['Deployment', 'Blue-Green'],
        },
      ],
    },
    {
      id: 'seml-responsible',
      title: 'Responsible AI & LLMOps',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1ZM2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>',
      topics: [
        {
          title: 'Explainability — SHAP, LIME & Counterfactuals',
          notes: 'Interpretability means the model is understandable by itself (shallow trees, linear weights); explainability adds post-hoc explanations for black-box models. Global SHAP ranks features across the dataset; local SHAP/LIME explains one prediction as additive pushes from a base value. Counterfactuals (\u201ca credit score of 705 would flip the decision\u201d) make explanations actionable.',
          formulas: [
            '\\(f(x) = \\phi_0 + \\sum_{j=1}^{M} \\phi_j\\)',
          ],
          interactive: { file: 'Subject_2_SEML/interactive/seml-responsible-ai-llmops.html?v=2026-10-06#xai', label: 'Explainability Inspector' },
          tags: ['XAI', 'SHAP', 'LIME'],
        },
        {
          title: 'Provenance, Lineage, Versioning & Reproducibility',
          notes: 'Provenance records where data came from (source, owner, consent, checksum); lineage records every transformation that produced an artifact. Version code with Git, data with DVC, models in the MLflow registry and environments with Docker. Pin random seeds and dependency versions so the same inputs reproduce the same model \u2014 the basis for audits.',
          formulas: [],
          interactive: { file: 'Subject_2_SEML/interactive/seml-responsible-ai-llmops.html?v=2026-10-06#lineage', label: 'Lineage & Reproducibility Lab' },
          tags: ['Lineage', 'DVC', 'MLflow'],
        },
        {
          title: 'LLMOps — Tokens, Cost, Latency & Temperature',
          notes: 'LLMOps telemetry tracks input, context and completion tokens, cost per request, and latency split into time-to-first-token (grows with prompt and context length) and generation time (grows with output tokens). Temperature rescales the logits: near 0 is deterministic and best for factual extraction; higher values are more creative but riskier. Top-p keeps only the smallest set of tokens covering probability p.',
          formulas: [
            '\\(\\text{cost} = \\frac{n_{in}\\,p_{in} + n_{out}\\,p_{out}}{10^6}\\)',
            '\\(p_i = \\frac{e^{z_i/T}}{\\sum_j e^{z_j/T}}\\)',
          ],
          interactive: { file: 'Subject_2_SEML/interactive/seml-responsible-ai-llmops.html?v=2026-10-06#llmops', label: 'LLMOps Telemetry Tracker' },
          tags: ['LLMOps', 'Tokens', 'Cost'],
        },
      ],
    },
  ];

  /* ----------------------------------------------------------
     DATA — PyTorch Concept Groups & Topics
     All groups use the subject-level accent (ember). Labs live in
     Subject_4_PyTorch/interactive and share pt-lab.css/js + pt-qa.js.
     ---------------------------------------------------------- */
  const PT_V = '?v=2026-10-11';
  const pt = (file, hash) => file + PT_V + (hash ? '#' + hash : '');
  const PYTORCH_CONCEPTS = [
    {
      id: 'pt-foundations',
      title: 'Foundations',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/><path d="M8 17a4 4 0 0 0 8 0"/></svg>',
      topics: [
        {
          title: 'What is PyTorch? Dynamic Graphs & the Ecosystem',
          notes: 'PyTorch is two ideas: tensors (NumPy-like arrays that run on GPUs) and autograd (automatic gradients). Its graphs are define-by-run — recorded as your Python executes — so loops and if-statements just work and errors point at your own line. Covers the Torch → PyTorch 2.x history, PyTorch vs TensorFlow, and the core modules you import every day.',
          formulas: [],
          interactive: { file: pt('pt-01-intro.html', 'what'), label: 'History & Features' },
          extras: [
            { file: pt('pt-01-intro.html', 'graphs'), label: 'Dynamic Graph Builder' },
            { file: pt('pt-01-intro.html', 'compare'), label: 'PyTorch vs TensorFlow' },
            { file: pt('pt-01-intro.html', 'ecosystem'), label: 'Module Map' },
          ],
          tags: ['Interactive', 'Must-know', 'Define-by-run'],
        },
      ],
    },
    {
      id: 'pt-tensors',
      title: 'Tensors',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="m2 12 8.58 3.91a2 2 0 0 0 1.66 0L21 12M2 17l8.58 3.91a2 2 0 0 0 1.66 0L21 17"/></svg>',
      topics: [
        {
          title: 'Creating Tensors & dtypes',
          notes: 'Every input, weight and gradient is a tensor with a shape, a dtype and a device. Factory playground for zeros, randn, arange, linspace and friends with manual_seed; torch.tensor vs torch.Tensor vs from_numpy; why float32 is the default and why class labels must be int64; a weight-memory calculator and a type-promotion checker.',
          formulas: [],
          interactive: { file: pt('pt-02-tensors.html', 'create'), label: 'Tensor Factory' },
          extras: [{ file: pt('pt-02-tensors.html', 'dtypes'), label: 'dtypes & Memory' }],
          tags: ['Interactive', 'Creation', 'dtype'],
        },
        {
          title: 'Maths, Reductions, matmul & Broadcasting',
          notes: 'The dim argument names the axis that disappears; keepdim keeps it with size 1 for broadcasting back. (n, m) @ (m, p) → (n, p) is what every Linear layer does. Broadcasting aligns shapes from the right and stretches size-1 dims — and silently turns an (N,1) − (N,) loss into (N, N).',
          formulas: [
            '\\(C_{ij} = \\sum_k A_{ik} B_{kj}\\)',
          ],
          interactive: { file: pt('pt-02-tensors.html', 'ops'), label: 'Reduction & matmul Visualiser' },
          extras: [{ file: pt('pt-02-tensors.html', 'broadcast'), label: 'Broadcast Checker' }],
          tags: ['Interactive', 'Must-know', 'Broadcasting'],
        },
        {
          title: 'Indexing, view vs reshape, Strides & Memory',
          notes: 'A tensor is flat storage plus shape and strides. view/reshape/unsqueeze re-read memory; transpose/permute only swap strides, making the tensor non-contiguous so view refuses it. Simulate storage and strides step by step, see which slices are views vs copies, and which aliases change after an in-place write (clone, detach, numpy).',
          formulas: [],
          interactive: { file: pt('pt-02-tensors.html', 'reshape'), label: 'Stride Simulator' },
          extras: [
            { file: pt('pt-02-tensors.html', 'index'), label: 'Indexing Playground' },
            { file: pt('pt-02-tensors.html', 'memory'), label: 'Shared-Memory Lab' },
          ],
          tags: ['Interactive', 'Must-know', 'view/reshape'],
        },
      ],
    },
    {
      id: 'pt-autograd',
      title: 'Autograd',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/></svg>',
      topics: [
        {
          title: 'Autograd, Computation Graphs & backward()',
          notes: 'Operations on tensors with requires_grad=True are recorded into a graph; loss.backward() walks it in reverse applying the chain rule and fills .grad on the leaves. Compare hand-derived neuron gradients with autograd, then step through backward() node by node — including a branch where gradients add up.',
          formulas: [
            '\\(\\frac{\\partial L}{\\partial w} = \\frac{\\partial L}{\\partial \\hat y}\\,\\frac{\\partial \\hat y}{\\partial z}\\,\\frac{\\partial z}{\\partial w} = (\\hat y - y)\\,x\\)',
          ],
          interactive: { file: pt('pt-03-autograd.html', 'why'), label: 'Hand vs Autograd' },
          extras: [{ file: pt('pt-03-autograd.html', 'graph'), label: 'Backward-Pass Stepper' }],
          tags: ['Interactive', 'Must-know', 'Chain rule'],
        },
        {
          title: 'Gradient Accumulation, zero_grad, no_grad & detach',
          notes: 'backward() adds into .grad, which is why every step calls optimizer.zero_grad() — watch training oscillate without it. no_grad disables recording for evaluation and manual updates, detach cuts one tensor from the graph, and requires_grad_(False) freezes parameters.',
          formulas: [],
          interactive: { file: pt('pt-03-autograd.html', 'accumulate'), label: 'Accumulation Lab' },
          extras: [{ file: pt('pt-03-autograd.html', 'control'), label: 'Is It Tracked?' }],
          tags: ['Interactive', 'Must-know', 'zero_grad'],
        },
      ],
    },
    {
      id: 'pt-workflow',
      title: 'Training Workflow',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>',
      topics: [
        {
          title: 'The 5-Step Training Loop',
          notes: 'forward → loss → zero_grad → backward → step: the same five lines train every PyTorch model. Walk through one iteration, train logistic regression or a small MLP live in the browser (decision boundary + loss curve, learning-rate failure modes), then write the breast-cancer pipeline from raw tensors.',
          formulas: [
            '\\(\\mathbf{w} \\leftarrow \\mathbf{w} - \\eta\\,\\nabla_{\\mathbf{w}} L\\)',
          ],
          interactive: { file: pt('pt-04-pipeline.html', 'loop'), label: 'Loop Walkthrough' },
          extras: [
            { file: pt('pt-04-pipeline.html', 'train'), label: 'Watch It Learn' },
            { file: pt('pt-04-pipeline.html', 'scratch'), label: 'From-Scratch Pipeline' },
          ],
          tags: ['Interactive', 'Must-know', 'Training loop'],
        },
        {
          title: 'nn.Module, nn.Sequential & Layers',
          notes: 'Subclass nn.Module, create layers in __init__, compute in forward, and call model(x). Layers assigned as attributes are registered automatically — a plain Python list is not. Build a model layer by layer and see shapes, parameter counts and the generated Sequential or class code.',
          formulas: [
            '\\(\\#\\text{params}(\\text{Linear}) = n_{in} \\cdot n_{out} + n_{out}\\)',
          ],
          interactive: { file: pt('pt-05-nn-module.html', 'module'), label: 'Model Builder' },
          extras: [{ file: pt('pt-05-nn-module.html', 'refactor'), label: 'Refactored Pipeline' }],
          tags: ['Interactive', 'Must-know', 'nn.Module'],
        },
        {
          title: 'Loss Functions & Optimizers',
          notes: 'CrossEntropyLoss takes raw logits and long targets (no softmax first); BCEWithLogitsLoss fuses sigmoid + BCE stably; MSE/L1/Huber for regression. Race SGD, momentum, RMSprop and Adam on a narrow valley to see why adaptive optimizers are the default and AdamW is preferred with weight decay.',
          formulas: [
            '\\(\\text{CE} = -\\log \\frac{e^{z_y}}{\\sum_j e^{z_j}}\\)',
          ],
          interactive: { file: pt('pt-05-nn-module.html', 'loss'), label: 'Loss Explorer' },
          extras: [{ file: pt('pt-05-nn-module.html', 'optim'), label: 'Optimizer Race' }],
          tags: ['Interactive', 'Must-know', 'CrossEntropy', 'Adam'],
        },
        {
          title: 'Dataset & DataLoader',
          notes: 'A Dataset implements __len__ and __getitem__; a DataLoader shuffles, batches, collates and loads in parallel workers. Visualise batches per epoch with shuffle and drop_last, pad variable-length text with a custom collate_fn, balance classes with WeightedRandomSampler and see how num_workers keeps the GPU busy.',
          formulas: [
            '\\(\\text{iterations/epoch} = \\lceil N / B \\rceil\\)',
          ],
          interactive: { file: pt('pt-06-dataset-dataloader.html', 'loader'), label: 'Batch Visualiser' },
          extras: [
            { file: pt('pt-06-dataset-dataloader.html', 'dataset'), label: 'Custom Dataset' },
            { file: pt('pt-06-dataset-dataloader.html', 'collate'), label: 'collate_fn & Padding' },
            { file: pt('pt-06-dataset-dataloader.html', 'sampler'), label: 'Samplers & Workers' },
            { file: pt('pt-06-dataset-dataloader.html', 'why'), label: 'Why Mini-batches' },
          ],
          tags: ['Interactive', 'Must-know', 'DataLoader'],
        },
      ],
    },
    {
      id: 'pt-networks',
      title: 'Building & Improving Networks',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>',
      topics: [
        {
          title: 'ANN on Fashion-MNIST & train() vs eval()',
          notes: 'Flatten 28×28 images to 784 features, two ReLU hidden layers, 10 logits. Follow one image through the network with live parameter counts, then use the mode simulator to see why evaluation needs both model.eval() (dropout/BatchNorm behaviour) and torch.no_grad() (memory).',
          formulas: [],
          interactive: { file: pt('pt-07-ann-gpu.html', 'arch'), label: 'Shape Flow' },
          extras: [{ file: pt('pt-07-ann-gpu.html', 'train'), label: 'Mode Simulator' }],
          tags: ['Interactive', 'Must-know', 'Fashion-MNIST'],
        },
        {
          title: 'Training on the GPU',
          notes: 'Pick a device once, model.to(device) once (in place), and xb = xb.to(device) for every batch (returns a new tensor). The device debugger reproduces "Expected all tensors to be on the same device" for the model, the inputs, the labels and tensors created inside forward.',
          formulas: [],
          interactive: { file: pt('pt-07-ann-gpu.html', 'gpu'), label: 'Device Debugger' },
          tags: ['Interactive', 'Must-know', 'CUDA'],
        },
        {
          title: 'Dropout, BatchNorm, Weight Decay & Early Stopping',
          notes: 'Fight overfitting: early stopping restores the best validation epoch; dropout zeroes units with probability p and scales survivors by 1/(1−p); BatchNorm normalises with batch statistics in training and running averages in eval; weight decay shrinks weights — shown with an exact ridge fit.',
          formulas: [
            '\\(\\hat x = \\frac{x - \\mu_B}{\\sqrt{\\sigma_B^2 + \\epsilon}},\; y = \\gamma \\hat x + \\beta\\)',
          ],
          interactive: { file: pt('pt-08-optimizing.html', 'dropout'), label: 'Dropout Lab' },
          extras: [
            { file: pt('pt-08-optimizing.html', 'overfit'), label: 'Early Stopping' },
            { file: pt('pt-08-optimizing.html', 'batchnorm'), label: 'BatchNorm Lab' },
            { file: pt('pt-08-optimizing.html', 'weightdecay'), label: 'Weight Decay Fit' },
          ],
          tags: ['Interactive', 'Must-know', 'Regularisation'],
        },
        {
          title: 'Hyperparameter Tuning with Optuna',
          notes: 'Hyperparameters are chosen, not learned. A grid explodes combinatorially; random search tries more values of the hyperparameters that matter; Optuna’s TPE sampler learns where good trials are. Race the three on the same budget, then watch MedianPruner stop weak trials early.',
          formulas: [],
          interactive: { file: pt('pt-09-optuna.html', 'search'), label: 'Search Race' },
          extras: [
            { file: pt('pt-09-optuna.html', 'what'), label: 'Grid-Size Calculator' },
            { file: pt('pt-09-optuna.html', 'code'), label: 'Optuna Code & Pruning' },
          ],
          tags: ['Interactive', 'Optuna', 'TPE'],
        },
      ],
    },
    {
      id: 'pt-vision',
      title: 'Computer Vision',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/></svg>',
      topics: [
        {
          title: 'Convolution, Padding, Stride & Pooling',
          notes: 'A 3×3 learned filter slides over the image, multiplying and summing; padding preserves size, stride downsamples, max-pooling halves H and W. Edit the kernel, animate the window and hover any output cell to see its exact computation.',
          formulas: [
            '\\(\\text{out} = \\left\\lfloor \\frac{N - K + 2P}{S} \\right\\rfloor + 1\\)',
            '\\(\\#\\text{params} = c_{out}(c_{in} K^2 + 1)\\)',
          ],
          interactive: { file: pt('pt-10-cnn.html', 'conv'), label: 'Convolution Playground' },
          extras: [{ file: pt('pt-10-cnn.html', 'pool'), label: 'Pooling Lab' }],
          tags: ['Interactive', 'Must-know', 'Conv2d'],
        },
        {
          title: 'CNN Shapes & a Fashion-MNIST CNN',
          notes: 'Track (C, H, W) through every layer so the first Linear gets the right in_features — the classic "mat1 and mat2 shapes cannot be multiplied" fix. The calculator generates the nn.Sequential code; then the full Conv → BN → ReLU → Pool CNN with data augmentation.',
          formulas: [],
          interactive: { file: pt('pt-10-cnn.html', 'shapes'), label: 'Shape Calculator' },
          extras: [{ file: pt('pt-10-cnn.html', 'code'), label: 'Fashion-MNIST CNN' }],
          tags: ['Interactive', 'Shapes', 'CNN'],
        },
        {
          title: 'Transfer Learning — Freeze, Replace the Head, Fine-tune',
          notes: 'Reuse an ImageNet backbone: freeze parameters with requires_grad=False, swap the final layer for your classes, then optionally unfreeze the last block with a smaller learning rate. Toggle blocks of ResNet-18 or VGG16 and see real trainable-parameter counts; pick a strategy from dataset size and similarity.',
          formulas: [],
          interactive: { file: pt('pt-11-transfer-learning.html', 'freeze'), label: 'Freeze Explorer' },
          extras: [
            { file: pt('pt-11-transfer-learning.html', 'why'), label: 'Why It Works' },
            { file: pt('pt-11-transfer-learning.html', 'strategy'), label: 'Strategy Picker' },
            { file: pt('pt-11-transfer-learning.html', 'code'), label: 'Fine-tuning Code' },
          ],
          tags: ['Interactive', 'Must-know', 'ResNet', 'VGG16'],
        },
      ],
    },
    {
      id: 'pt-sequences',
      title: 'Sequence Models',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h10M4 17h13"/></svg>',
      topics: [
        {
          title: 'Text Pipeline & nn.Embedding',
          notes: 'Tokenise, build a vocabulary with &lt;PAD&gt;=0 and &lt;UNK&gt;=1, encode to ids, then look rows up in nn.Embedding: (N, L) long → (N, L, dim). Build a vocabulary from Q&A pairs and see unknown words map to &lt;UNK&gt;.',
          formulas: [],
          interactive: { file: pt('pt-12-rnn.html', 'text'), label: 'Vocabulary Builder' },
          extras: [{ file: pt('pt-12-rnn.html', 'embed'), label: 'Embedding Lookup' }],
          tags: ['Interactive', 'Tokenisation', 'Embedding'],
        },
        {
          title: 'RNNs & a Question-Answering Model',
          notes: 'One cell reused at every step carries a hidden state forward. Step through a sentence, compute nn.RNN / LSTM / GRU output and h_n shapes (h_n is never batch-first) and parameter counts, then wire Embedding → RNN → Linear into a small QA classifier.',
          formulas: [
            '\\(h_t = \\tanh(W_{ih} x_t + W_{hh} h_{t-1} + b)\\)',
          ],
          interactive: { file: pt('pt-12-rnn.html', 'unroll'), label: 'RNN Stepper & Shapes' },
          extras: [{ file: pt('pt-12-rnn.html', 'qa'), label: 'QA Model' }],
          tags: ['Interactive', 'Must-know', 'RNN'],
        },
        {
          title: 'LSTM Gates & a Next-Word Predictor',
          notes: 'Plain RNN gradients vanish exponentially; the LSTM’s additive cell state, scaled by a forget gate near 1, carries them across many steps. Drive an LSTM unit’s gates by hand, turn a corpus into left-padded n-gram training data, and generate text with greedy or temperature sampling.',
          formulas: [
            '\\(c_t = f_t \\odot c_{t-1} + i_t \\odot \\tilde g_t,\; h_t = o_t \\odot \\tanh(c_t)\\)',
          ],
          interactive: { file: pt('pt-13-lstm.html', 'gates'), label: 'LSTM Cell' },
          extras: [
            { file: pt('pt-13-lstm.html', 'vanish'), label: 'Vanishing Gradients' },
            { file: pt('pt-13-lstm.html', 'data'), label: 'N-gram Dataset Builder' },
            { file: pt('pt-13-lstm.html', 'predict'), label: 'Text Generator' },
          ],
          tags: ['Interactive', 'Must-know', 'LSTM'],
        },
      ],
    },
    {
      id: 'pt-production',
      title: 'Production & Revision',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
      topics: [
        {
          title: 'Saving, Reproducibility, Mixed Precision & torch.compile',
          notes: 'Save state_dicts, not pickled models; checkpoints need the optimizer and epoch to resume. Seed every RNG for repeatable runs. See bit-by-bit why float16 gradients underflow (GradScaler) while bfloat16 doesn’t, and what torch.compile does to your model.',
          formulas: [],
          interactive: { file: pt('pt-14-essentials.html', 'save'), label: 'Checkpoint Builder' },
          extras: [
            { file: pt('pt-14-essentials.html', 'repro'), label: 'Seed Lab' },
            { file: pt('pt-14-essentials.html', 'amp'), label: 'Float Formats' },
            { file: pt('pt-14-essentials.html', 'compile'), label: 'torch.compile' },
          ],
          tags: ['Interactive', 'Must-know', 'state_dict', 'AMP'],
        },
        {
          title: 'Debugging Common PyTorch Errors',
          notes: 'Most errors are shape, dtype or device errors. Paste an error message — mat1 and mat2, same device, Long vs Float, target size, inplace operation, CUDA OOM, missing state_dict keys — and get the cause and the fix.',
          formulas: [],
          interactive: { file: pt('pt-14-essentials.html', 'errors'), label: 'Error Decoder' },
          tags: ['Interactive', 'Must-know', 'Debugging'],
        },
        {
          title: 'Q&A Bank, Flashcards & Cheat Sheet',
          notes: 'All 116 questions from every module in one searchable place, with a must-know filter and flashcard mode, plus a starred cheat sheet of everyday functions and a one-screen training template. Modules follow CampusX’s Practical Deep Learning using PyTorch playlist.',
          formulas: [],
          interactive: { file: pt('pt-15-qa-bank.html', 'all'), label: 'Q&A Bank' },
          extras: [
            { file: pt('pt-15-qa-bank.html', 'flash'), label: 'Flashcards' },
            { file: pt('pt-15-qa-bank.html', 'cheat'), label: 'Cheat Sheet' },
            { file: pt('pt-15-qa-bank.html', 'map'), label: 'Course Map' },
          ],
          tags: ['Interactive', 'Revision', 'Interview prep'],
        },
      ],
    },
  ];

  /* ----------------------------------------------------------
     FASTAPI — learning hub (CampusX "FastAPI for Machine Learning")
     Labs live in Subject_5_FastAPI/interactive and share
     fa-lab.css/js + fa-qa.js.
     ---------------------------------------------------------- */
  const FA_V = '?v=2026-10-11';
  const fa = (file, hash) => file + FA_V + (hash ? '#' + hash : '');
  const FA_ICON = {
    web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 10 5-10 5L2 7l10-5z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  };
  const FASTAPI_CONCEPTS = [
    {
      id: 'fa-foundations',
      title: 'APIs, HTTP & FastAPI',
      icon: FA_ICON.web,
      topics: [
        {
          title: 'The Big Picture: APIs & Why ML Needs Them',
          notes: 'The whole course in one story: a model in a notebook becomes a service anyone can call. An API is a contract between programs; a web API speaks HTTP and JSON. Monolith vs API-driven design (the IRCTC example), why models are served behind APIs, and an interview heat map of where questions land.',
          formulas: [],
          interactive: { file: fa('fa-01-apis.html', 'journey'), label: 'Course Journey & Heat Map' },
          extras: [
            { file: fa('fa-01-apis.html', 'apis'), label: 'Monolith vs API' },
            { file: fa('fa-01-apis.html', 'ml'), label: 'The Final System' },
          ],
          tags: ['Interactive', 'Must-know', 'Architecture'],
        },
        {
          title: 'HTTP Essentials: URLs, Methods & Status Codes',
          notes: 'Anatomy of a URL, request and response; GET/POST/PUT/PATCH/DELETE; safe vs idempotent methods (why DELETE twice is fine and POST twice is not); and the status codes you must choose deliberately — 201, 204, 400, 401, 404, 409, 422, 500, 503.',
          formulas: [],
          interactive: { file: fa('fa-02-http.html', 'url'), label: 'URL & Request Anatomy' },
          extras: [
            { file: fa('fa-02-http.html', 'methods'), label: 'Idempotency Simulator' },
            { file: fa('fa-02-http.html', 'status'), label: 'Status-Code Quiz' },
          ],
          tags: ['Interactive', 'Must-know', 'HTTP'],
        },
        {
          title: 'What Is FastAPI? Starlette, Pydantic, ASGI',
          notes: 'FastAPI is a thin type-hint-driven layer: Uvicorn serves, Starlette routes, Pydantic validates. WSGI handles one request per worker at a time; ASGI lets one worker juggle many while they wait on I/O. FastAPI vs Flask vs Django, honestly — including when "faster" doesn\'t matter.',
          formulas: [],
          interactive: { file: fa('fa-03-fastapi.html', 'stack'), label: 'Stack Explorer' },
          extras: [
            { file: fa('fa-03-fastapi.html', 'asgi'), label: 'WSGI vs ASGI Simulator' },
            { file: fa('fa-03-fastapi.html', 'compare'), label: 'Flask vs FastAPI' },
          ],
          tags: ['Interactive', 'Must-know', 'ASGI'],
        },
      ],
    },
    {
      id: 'fa-core',
      title: 'Building Endpoints',
      icon: FA_ICON.bolt,
      topics: [
        {
          title: 'First App, Request Lifecycle & /docs',
          notes: 'Decorators map paths and methods to functions; uvicorn main:app --reload runs them. Follow one request through the seven lifecycle steps and see exactly where 404, 405 and 422 come from. Every model becomes an OpenAPI schema, so /docs and /redoc are free.',
          formulas: [],
          interactive: { file: fa('fa-04-first-app.html', 'hello'), label: 'uvicorn Command Builder' },
          extras: [
            { file: fa('fa-04-first-app.html', 'lifecycle'), label: 'Lifecycle Stepper' },
            { file: fa('fa-04-first-app.html', 'docs'), label: 'Model → OpenAPI Schema' },
          ],
          tags: ['Interactive', 'Must-know', 'Lifecycle'],
        },
        {
          title: 'Path & Query Parameters',
          notes: 'Path parameters identify a resource; query parameters filter, sort and paginate it. Path() and Query() add bounds and docs, Literal restricts values, HTTPException returns errors, and route order decides whether /patients/me ever matches. Includes the course\'s inverted-sort bug.',
          formulas: [],
          interactive: { file: fa('fa-05-params.html', 'path'), label: 'Route Matcher' },
          extras: [
            { file: fa('fa-05-params.html', 'query'), label: '/sort Simulator' },
            { file: fa('fa-05-params.html', 'source'), label: 'Where Parameters Come From' },
          ],
          tags: ['Interactive', 'Must-know', 'Parameters'],
        },
        {
          title: 'Pydantic: Validation, Validators & Computed Fields',
          notes: 'Type hints become runtime guarantees. Field constraints, required vs optional (Optional[int] is not the same as = None), lax vs strict coercion, extra="forbid", field and model validators in before/after mode, computed fields (BMI and verdict) and model_dump options including exclude_unset.',
          formulas: [],
          interactive: { file: fa('fa-06-pydantic.html', 'why'), label: 'Validation Playground' },
          extras: [
            { file: fa('fa-06-pydantic.html', 'fields'), label: 'Required/Optional Quiz' },
            { file: fa('fa-06-pydantic.html', 'validators'), label: 'Validator Pipeline' },
            { file: fa('fa-06-pydantic.html', 'computed'), label: 'Computed Fields' },
            { file: fa('fa-06-pydantic.html', 'serialize'), label: 'model_dump Lab' },
          ],
          tags: ['Interactive', 'Must-know', 'Pydantic'],
        },
        {
          title: 'CRUD: POST, PUT/PATCH & DELETE',
          notes: 'Request bodies, 201 vs 409 vs 422, and the partial-update algorithm: dump with exclude_unset, merge, rebuild the model so computed fields refresh. PUT vs PATCH, REST naming, and a live console for the course\'s Patient API — including the create endpoint that never saved anything.',
          formulas: [],
          interactive: { file: fa('fa-07-crud.html', 'post'), label: 'POST Simulator' },
          extras: [
            { file: fa('fa-07-crud.html', 'update'), label: 'Update Algorithm Stepper' },
            { file: fa('fa-07-crud.html', 'delete'), label: 'PUT vs PATCH & REST' },
            { file: fa('fa-07-crud.html', 'playground'), label: 'Live API Console' },
          ],
          tags: ['Interactive', 'Must-know', 'CRUD'],
        },
      ],
    },
    {
      id: 'fa-ml',
      title: 'Serving ML in Production',
      icon: FA_ICON.cpu,
      topics: [
        {
          title: 'Serving an ML Model: Insurance Premium Predictor',
          notes: 'Users send raw facts; the model needs engineered features. Computed fields derive BMI, age group, lifestyle risk and city tier in the schema; the /predict flow goes Streamlit → FastAPI → Pydantic → DataFrame → predict_proba → JSON. Load the model once, never per request.',
          formulas: [],
          interactive: { file: fa('fa-08-ml-serving.html', 'features'), label: 'Live Feature Engineering' },
          extras: [
            { file: fa('fa-08-ml-serving.html', 'predict'), label: '/predict Flow' },
            { file: fa('fa-08-ml-serving.html', 'loadonce'), label: 'Load-Once Simulator' },
          ],
          tags: ['Interactive', 'Must-know', 'ML serving'],
        },
        {
          title: 'Production-Ready: Structure, /health, response_model, Errors',
          notes: 'Separation of concerns (which files change when you swap the model?), /health for load balancers with liveness vs readiness, response_model as the output contract (and how JSONResponse bypasses it), and the right status code for every failure without leaking str(e).',
          formulas: [],
          interactive: { file: fa('fa-09-production.html', 'structure'), label: 'Change-Impact Quiz' },
          extras: [
            { file: fa('fa-09-production.html', 'health'), label: 'Load-Balancer Simulator' },
            { file: fa('fa-09-production.html', 'response'), label: 'Contract Checker' },
            { file: fa('fa-09-production.html', 'errors'), label: 'Status-Code Drill' },
          ],
          tags: ['Interactive', 'Must-know', 'Production'],
        },
        {
          title: 'Docker & AWS EC2 Deployment',
          notes: 'Image vs container, Dockerfile layer caching (why requirements.txt is copied first), -p HOST:CONTAINER and why uvicorn must bind 0.0.0.0, the six-step Docker Hub → EC2 pipeline, and a troubleshooter for "it runs but the browser times out" — security groups and arm64 vs amd64 images.',
          formulas: [],
          interactive: { file: fa('fa-10-docker-aws.html', 'docker'), label: 'Layer-Cache Simulator' },
          extras: [
            { file: fa('fa-10-docker-aws.html', 'ports'), label: 'Port-Mapping Tester' },
            { file: fa('fa-10-docker-aws.html', 'deploy'), label: 'EC2 Pipeline & Troubleshooter' },
          ],
          tags: ['Interactive', 'Docker', 'AWS'],
        },
      ],
    },
    {
      id: 'fa-beyond',
      title: 'Beyond the Course',
      icon: FA_ICON.layers,
      topics: [
        {
          title: 'async def vs def: The Event Loop',
          notes: 'async def runs on the single event loop; def runs in a thread pool. One time.sleep or requests.get inside async def freezes every user, including /health. An event-loop simulator, the decision rule (async libraries → async def; sync or CPU work → def), and run_in_threadpool for mixing.',
          formulas: [],
          interactive: { file: fa('fa-11-async.html', 'loop'), label: 'Event-Loop Simulator' },
          extras: [{ file: fa('fa-11-async.html', 'rules'), label: 'async or def? Drill' }],
          tags: ['Interactive', 'Must-know', 'Concurrency'],
        },
        {
          title: 'Dependencies, Lifespan & APIRouter',
          notes: 'Depends resolves a graph of reusable functions per request — pagination, API-key auth (401), DB sessions with yield teardown — with per-request caching and dependency_overrides for tests. lifespan loads the model once and cleans up; APIRouter splits a big app and versions it.',
          formulas: [],
          interactive: { file: fa('fa-12-dependencies.html', 'depends'), label: 'Dependency Resolver' },
          extras: [
            { file: fa('fa-12-dependencies.html', 'lifespan'), label: 'Lifespan Timeline' },
            { file: fa('fa-12-dependencies.html', 'routers'), label: 'Prefix Composer' },
          ],
          tags: ['Interactive', 'Must-know', 'Depends'],
        },
        {
          title: 'Middleware, CORS, BackgroundTasks, Testing & Auth',
          notes: 'The middleware onion and exception handlers, a CORS checker (why the browser blocks what curl and Streamlit don\'t), BackgroundTasks vs a real queue, a TestClient suite that catches the course bugs with round-trip tests, and API keys vs OAuth2 + JWT with a token decoder.',
          formulas: [],
          interactive: { file: fa('fa-13-middleware-testing.html', 'middleware'), label: 'Middleware Onion' },
          extras: [
            { file: fa('fa-13-middleware-testing.html', 'cors'), label: 'CORS Checker' },
            { file: fa('fa-13-middleware-testing.html', 'background'), label: 'BackgroundTasks' },
            { file: fa('fa-13-middleware-testing.html', 'testing'), label: 'Test Runner' },
            { file: fa('fa-13-middleware-testing.html', 'auth'), label: 'JWT Decoder' },
          ],
          tags: ['Interactive', 'Must-know', 'Testing', 'Auth'],
        },
      ],
    },
    {
      id: 'fa-revision',
      title: 'Bug Hunt & Revision',
      icon: FA_ICON.book,
      topics: [
        {
          title: 'Bug Hunt: 12 Real Bugs from the Course Code',
          notes: 'Silent data loss, an inverted sort, a copy-pasted verdict, schema drift, a bypassed response_model, a client/server contract mismatch, CWD-relative paths and leaked exceptions. Click the line you think is wrong, then reveal the cause, the fix and the interview lesson.',
          formulas: [],
          interactive: { file: fa('fa-14-bug-hunt.html', 'list'), label: 'Spot the Bug' },
          extras: [],
          tags: ['Interactive', 'Code review', 'Interview prep'],
        },
        {
          title: 'Q&A Bank, Flashcards, Cheat Sheet & Practice Plan',
          notes: 'All 81 questions in one searchable place with a must-know filter and flashcards, a starred FastAPI + Pydantic cheat sheet, a complete service on one screen, and a practice plan: ten drills, a fix-my-code round and the AdServe capstone. Modules follow CampusX\'s FastAPI for Machine Learning playlist.',
          formulas: [],
          interactive: { file: fa('fa-15-qa-bank.html', 'all'), label: 'Q&A Bank' },
          extras: [
            { file: fa('fa-15-qa-bank.html', 'flash'), label: 'Flashcards' },
            { file: fa('fa-15-qa-bank.html', 'cheat'), label: 'Cheat Sheet' },
            { file: fa('fa-15-qa-bank.html', 'exercises'), label: 'Practice Plan' },
            { file: fa('fa-15-qa-bank.html', 'map'), label: 'Course Map' },
          ],
          tags: ['Interactive', 'Revision', 'Interview prep'],
        },
      ],
    },
  ];

  /* ----------------------------------------------------------
     ML REVISION — most-asked ML / DL / LLM / RAG / design interview
     questions with interactive intuition. Labs live in
     Subject_6_MLRevision/interactive (mr-lab.css/js + mr-qa.js).
     ---------------------------------------------------------- */
  const MR_V = '?v=2026-10-22';
  const mr = (file, hash) => file + MR_V + (hash ? '#' + hash : '');
  const MR_ICON = {
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    tree: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v5M5 17v-5h14v5"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  };
  const MLREV_CONCEPTS = [
    {
      id: 'mr-fundamentals',
      title: 'ML Fundamentals',
      icon: MR_ICON.target,
      topics: [
        {
          title: 'Bias–Variance, Regularization & Validation',
          notes: 'The most-asked ML question, made visible: fit the same model to 30 noisy datasets and watch bias² and variance trade off as complexity grows. L1 vs L2 with the diamond-vs-circle picture and live coefficients, learning-curve diagnosis, k-fold vs stratified vs time-series vs grouped CV, and a data-leakage drill.',
          formulas: [],
          interactive: { file: mr('mr-01-generalization.html', 'tradeoff'), label: 'Bias–Variance Decomposer' },
          extras: [
            { file: mr('mr-01-generalization.html', 'regularization'), label: 'L1 vs L2 Lab' },
            { file: mr('mr-01-generalization.html', 'curves'), label: 'Learning-Curve Doctor' },
            { file: mr('mr-01-generalization.html', 'validation'), label: 'CV & Leakage Drill' },
          ],
          tags: ['Interactive', 'Must-know', 'Interview prep'],
        },
        {
          title: 'Evaluation Metrics: Precision, Recall, ROC vs PR, Calibration',
          notes: 'Move a decision threshold and watch the confusion matrix, precision, recall and F1 change; see why ROC-AUC barely moves under heavy imbalance while PR-AUC collapses; the accuracy paradox; MSE vs MAE with a draggable outlier; and a reliability diagram for calibration.',
          formulas: [],
          interactive: { file: mr('mr-02-metrics.html', 'confusion'), label: 'Threshold Explorer' },
          extras: [
            { file: mr('mr-02-metrics.html', 'curves'), label: 'ROC vs PR' },
            { file: mr('mr-02-metrics.html', 'imbalance'), label: 'Class Imbalance' },
            { file: mr('mr-02-metrics.html', 'regression'), label: 'Regression Metrics' },
            { file: mr('mr-02-metrics.html', 'calibration'), label: 'Calibration' },
          ],
          tags: ['Interactive', 'Must-know', 'Metrics'],
        },
        {
          title: 'Gradient Descent, Optimizers & Training Stability',
          notes: 'Learning rates that crawl, converge, oscillate and diverge; SGD vs momentum vs RMSprop vs Adam racing across a narrow valley; how batch size adds noise; vanishing and exploding gradients by depth, activation and initialisation; dropout masks and batch-norm train vs eval.',
          formulas: [],
          interactive: { file: mr('mr-03-optimization.html', 'gd'), label: 'Learning-Rate Stepper' },
          extras: [
            { file: mr('mr-03-optimization.html', 'optimizers'), label: 'Optimizer Race' },
            { file: mr('mr-03-optimization.html', 'batch'), label: 'Batch Size' },
            { file: mr('mr-03-optimization.html', 'gradients'), label: 'Vanishing Gradients' },
            { file: mr('mr-03-optimization.html', 'norm'), label: 'Dropout & BatchNorm' },
          ],
          tags: ['Interactive', 'Must-know', 'Deep learning'],
        },
      ],
    },
    {
      id: 'mr-models',
      title: 'Models & Data',
      icon: MR_ICON.tree,
      topics: [
        {
          title: 'Classic Models: Logistic, Trees, Bagging vs Boosting, SVM, k-NN',
          notes: 'Why logistic beats linear regression for classification, a Gini/entropy split finder, random-forest averaging vs gradient-boosted stumps fitting residuals, an SVM whose margin you control with C, and k-NN boundaries plus the curse of dimensionality.',
          formulas: [],
          interactive: { file: mr('mr-04-models.html', 'linear'), label: 'Linear vs Logistic' },
          extras: [
            { file: mr('mr-04-models.html', 'trees'), label: 'Split Finder' },
            { file: mr('mr-04-models.html', 'ensembles'), label: 'Bagging vs Boosting' },
            { file: mr('mr-04-models.html', 'svm'), label: 'SVM Margin' },
            { file: mr('mr-04-models.html', 'knn'), label: 'k-NN & Dimensionality' },
          ],
          tags: ['Interactive', 'Must-know', 'Classic ML'],
        },
        {
          title: 'Clustering & PCA',
          notes: 'Step through k-means (assign, update, repeat) with random vs k-means++ starts and a non-convex failure case; choose k with the elbow and silhouette; compare k-means, hierarchical, DBSCAN and GMMs; rotate a projection axis until it becomes the first principal component.',
          formulas: [],
          interactive: { file: mr('mr-05-unsupervised.html', 'kmeans'), label: 'k-Means Stepper' },
          extras: [
            { file: mr('mr-05-unsupervised.html', 'choosek'), label: 'Choosing k' },
            { file: mr('mr-05-unsupervised.html', 'pca'), label: 'PCA Rotator' },
          ],
          tags: ['Interactive', 'Unsupervised'],
        },
        {
          title: 'Data & Feature Engineering',
          notes: 'Imputation under MCAR vs MNAR (and why missing indicators matter), one-hot vs label vs target vs hashing encoding with a target-leakage demo, which models need scaling and how min-max, standard and robust scalers react to an outlier, and log transforms for skewed features.',
          formulas: [],
          interactive: { file: mr('mr-06-features.html', 'missing'), label: 'Imputation Lab' },
          extras: [
            { file: mr('mr-06-features.html', 'encoding'), label: 'Encoder Playground' },
            { file: mr('mr-06-features.html', 'scaling'), label: 'Scaling Quiz' },
            { file: mr('mr-06-features.html', 'outliers'), label: 'Outliers & Skew' },
          ],
          tags: ['Interactive', 'Must-know', 'Data'],
        },
      ],
    },
    {
      id: 'mr-llm',
      title: 'Transformers & LLMs',
      icon: MR_ICON.spark,
      topics: [
        {
          title: 'Self-Attention, Positional Encoding & the KV Cache',
          notes: 'An attention heatmap with causal masking, why scores are divided by √d (softmax saturation demo), sinusoidal positional encodings vs RoPE, encoder vs decoder vs encoder–decoder, and a KV-cache memory calculator comparing MHA, GQA and MQA.',
          formulas: [],
          interactive: { file: mr('mr-07-transformers.html', 'attention'), label: 'Attention Heatmap' },
          extras: [
            { file: mr('mr-07-transformers.html', 'positional'), label: 'Positional Encoding' },
            { file: mr('mr-07-transformers.html', 'architectures'), label: 'Encoder vs Decoder' },
            { file: mr('mr-07-transformers.html', 'kvcache'), label: 'KV-Cache Calculator' },
          ],
          tags: ['Interactive', 'Must-know', 'Transformers'],
        },
        {
          title: 'LLMs: Tokenization, Sampling, Fine-Tuning & Alignment',
          notes: 'Watch BPE merges build a vocabulary, tune temperature, top-k and top-p and sample tokens, decide between prompting, RAG and fine-tuning, count LoRA parameters and memory, and follow pre-training → SFT → RLHF/DPO.',
          formulas: [],
          interactive: { file: mr('mr-08-llms.html', 'tokens'), label: 'BPE Stepper' },
          extras: [
            { file: mr('mr-08-llms.html', 'decoding'), label: 'Sampling Lab' },
            { file: mr('mr-08-llms.html', 'adapt'), label: 'Prompt vs RAG vs Fine-Tune' },
            { file: mr('mr-08-llms.html', 'align'), label: 'SFT, RLHF & DPO' },
          ],
          tags: ['Interactive', 'Must-know', 'GenAI'],
        },
      ],
    },
    {
      id: 'mr-rag',
      title: 'RAG & Agents',
      icon: MR_ICON.search,
      topics: [
        {
          title: 'RAG Fundamentals: Chunking, Embeddings, Hybrid Search, Re-ranking',
          notes: 'The indexing and query pipeline step by step, a chunk-size and overlap playground on a real policy document, cosine similarity in embedding space, BM25 vs dense vs hybrid with reciprocal rank fusion computed live, and cross-encoder re-ranking.',
          formulas: [],
          interactive: { file: mr('mr-09-rag.html', 'pipeline'), label: 'Pipeline Stepper' },
          extras: [
            { file: mr('mr-09-rag.html', 'chunking'), label: 'Chunking Playground' },
            { file: mr('mr-09-rag.html', 'embeddings'), label: 'Embeddings' },
            { file: mr('mr-09-rag.html', 'search'), label: 'Hybrid Search' },
            { file: mr('mr-09-rag.html', 'rerank'), label: 'Re-ranking' },
          ],
          tags: ['Interactive', 'Must-know', 'RAG'],
        },
        {
          title: 'RAG Evaluation & Production Debugging',
          notes: 'Click relevant results to compute precision@k, recall@k, MRR, MAP and nDCG; diagnose faithfulness vs context recall; ten practical production scenarios ("right docs, wrong answer", stale answers, product codes, follow-ups, latency, access control, prompt injection); lost-in-the-middle and advanced RAG.',
          formulas: [],
          interactive: { file: mr('mr-10-rag-eval.html', 'debug'), label: 'Production Scenarios' },
          extras: [
            { file: mr('mr-10-rag-eval.html', 'retrieval'), label: 'Retrieval Metrics' },
            { file: mr('mr-10-rag-eval.html', 'generation'), label: 'Faithfulness' },
            { file: mr('mr-10-rag-eval.html', 'advanced'), label: 'Advanced RAG' },
          ],
          tags: ['Interactive', 'Must-know', 'RAG'],
        },
        {
          title: 'Agents, Tool Calling, Prompt Injection & LLMOps',
          notes: 'Step through a ReAct agent with a failing tool and a retry, see the full tool-call round trip, toggle defences against an email prompt-injection attack, and estimate latency and monthly cost with caching and model routing.',
          formulas: [],
          interactive: { file: mr('mr-11-agents.html', 'react'), label: 'ReAct Stepper' },
          extras: [
            { file: mr('mr-11-agents.html', 'tools'), label: 'Tool Calling' },
            { file: mr('mr-11-agents.html', 'safety'), label: 'Injection Defence' },
            { file: mr('mr-11-agents.html', 'serving'), label: 'Cost & Latency' },
          ],
          tags: ['Interactive', 'Agents', 'LLMOps'],
        },
      ],
    },
    {
      id: 'mr-design',
      title: 'ML System Design',
      icon: MR_ICON.grid,
      topics: [
        {
          title: 'ML System Design: Framework, A/B Tests, Drift & Rollouts',
          notes: 'A worked eight-step answer to a design question, an A/B-test sample-size and duration calculator, a checklist for "offline NDCG up, online conversion down", a PSI drift calculator that tells drift from pipeline bugs, and shadow → canary → A/B rollouts.',
          formulas: [],
          interactive: { file: mr('mr-12-system-design.html', 'framework'), label: 'Design Framework' },
          extras: [
            { file: mr('mr-12-system-design.html', 'abtest'), label: 'A/B Sample Size' },
            { file: mr('mr-12-system-design.html', 'offline'), label: 'Offline vs Online' },
            { file: mr('mr-12-system-design.html', 'monitor'), label: 'Drift & Deployment' },
          ],
          tags: ['Interactive', 'Must-know', 'System design'],
        },
        {
          title: 'Recommender Systems: Retrieval → Ranking, Cold Start, Bandits',
          notes: 'The retrieval → filter → rank → re-rank funnel with a 200 ms latency budget, matrix factorisation you can train in the browser, two-tower models and cold start, which events count as positives and negatives, blending objectives with availability as a hard constraint, and Thompson-sampling exploration.',
          formulas: [],
          interactive: { file: mr('mr-13-recsys.html', 'funnel'), label: 'Funnel & Latency' },
          extras: [
            { file: mr('mr-13-recsys.html', 'models'), label: 'Matrix Factorisation' },
            { file: mr('mr-13-recsys.html', 'labels'), label: 'Positives & Negatives' },
            { file: mr('mr-13-recsys.html', 'blend'), label: 'Blending Objectives' },
            { file: mr('mr-13-recsys.html', 'explore'), label: 'Bandit Simulator' },
          ],
          tags: ['Interactive', 'Must-know', 'Recommenders'],
        },
      ],
    },
    {
      id: 'mr-revision',
      title: 'Revision',
      icon: MR_ICON.book,
      topics: [
        {
          title: 'Q&A Bank, Flashcards, Cheat Sheet & Answer Playbook',
          notes: 'All 190 questions with model answers in one searchable place, a must-know filter and flashcard mode, a one-screen formula cheat sheet, rapid-fire one-liners, and templates for answering concept, debugging, design and project questions.',
          formulas: [],
          interactive: { file: mr('mr-14-qa-bank.html', 'all'), label: 'Q&A Bank' },
          extras: [
            { file: mr('mr-14-qa-bank.html', 'flash'), label: 'Flashcards' },
            { file: mr('mr-14-qa-bank.html', 'cheat'), label: 'Cheat Sheet' },
            { file: mr('mr-14-qa-bank.html', 'playbook'), label: 'Answer Playbook' },
          ],
          tags: ['Interactive', 'Revision', 'Interview prep'],
        },
      ],
    },
  ];

  /* ----------------------------------------------------------
     SUBJECTS — each wraps its concept groups
     ---------------------------------------------------------- */
  const SUBJECTS = [
    {
      id: 'mlrevision',
      title: 'ML Revision',
      code: 'ML Interview Revision',
      description: 'The most frequently asked ML, deep learning, LLM, RAG and ML-system-design interview questions — each with a model answer, must-know markers and an interactive lab that makes the answer obvious: bias vs variance, ROC vs PR, attention, chunking, hybrid search, RAG debugging, A/B tests and recommenders. 190 Q&As.',
      emoji: '🎯',
      accent: 'iris',
      folder: 'Subject_6_MLRevision',
      conceptGroups: MLREV_CONCEPTS,
    },
    {
      id: 'pytorch',
      title: 'PyTorch for Deep Learning',
      code: 'PyTorch — Practical DL',
      description: 'A complete PyTorch learning hub: tensors, autograd, the training loop, nn.Module, DataLoader, GPU training, regularisation, Optuna, CNNs, transfer learning, RNNs and LSTMs — with interactive labs, code, theory and 116 Q&As (must-know ones starred).',
      emoji: '🔥',
      accent: 'ember',
      folder: 'Subject_4_PyTorch',
      conceptGroups: PYTORCH_CONCEPTS,
    },
    {
      id: 'fastapi',
      title: 'FastAPI for Machine Learning',
      code: 'FastAPI — APIs for ML',
      description: 'A complete FastAPI learning hub: HTTP, path and query parameters, Pydantic, CRUD, serving an ML model, production patterns, Docker and AWS, async, dependencies, testing and auth — with interactive labs, a bug hunt, a cheat sheet and 81 Q&As (must-know ones starred).',
      emoji: '🚀',
      accent: 'jade',
      folder: 'Subject_5_FastAPI',
      conceptGroups: FASTAPI_CONCEPTS,
    },
    {
      id: 'seml',
      title: 'Software Engineering for ML',
      code: 'SEML — AIMLC ZG566',
      description: 'Engineering production ML systems: GR4ML requirements, CQRS & pipe-and-filter, microservices, SAGA, agentic OOP, MLOps quality, Docker & Kubernetes, responsible AI and LLMOps — with interactive simulators.',
      emoji: '⚡',
      accent: 'orange',
      folder: 'Rag_illustration',
      conceptGroups: SEML_CONCEPTS,
    },
    {
      id: 'ml',
      title: 'Machine Learning',
      code: 'ML — AIMLC ZG565',
      description: 'Regression, classification, trees, SVMs, Bayesian learning, ensembles, clustering, and evaluation — with hands-on interactive labs and key formulas.',
      emoji: '🧠',
      accent: 'teal',
      folder: 'Subject_3_ML',
      conceptGroups: ML_CONCEPTS,
    },
    {
      id: 'mfml',
      title: 'Mathematical Foundations for ML',
      code: 'MFML — AIMLC ZC416',
      description: 'Linear algebra, calculus, optimisation, PCA, and SVMs — with interactive visuals and key formulas.',
      emoji: '📐',
      accent: 'lavender',
      folder: 'Subject_1_MFML',
      conceptGroups: MFML_CONCEPTS,
    },
  ];

  /* ----------------------------------------------------------
     PROJECTS DATA
     ---------------------------------------------------------- */
  const PROJECTS = [
    {
      id: 'llm-continued-pretraining',
      category: 'ai',
      title: 'Domain-Adapting an LLM: Continued Pretraining + QLoRA on AWS Docs',
      summary: 'Taught a small open LLM (Qwen2.5-1.5B) to troubleshoot AWS. I built a layout-aware pipeline that turns 14 official AWS PDF guides into 9.26 M clean tokens, ran full-parameter continued pretraining on one L40S GPU, generated 1,671 instruction pairs with a teacher LLM, and fine-tuned a 4-bit QLoRA adapter. Domain perplexity fell 21% with no forgetting of general knowledge, and the tuned model went from inventing procedures to short, correct, grounded answers.',
      image: 'Projects/LLM-Continued-Pretraining/overview.png',
      imageAlt: 'Pipeline from 14 AWS guides through continued pretraining, a teacher LLM and QLoRA fine-tuning, with a base-model answer that invents an Elastic IP procedure next to the tuned answer pointing to NAT gateways.',
      github: 'https://github.com/shray028/continued-pre-training',
      tags: ['PyTorch', 'Hugging Face', 'Continued Pretraining', 'QLoRA / PEFT', 'bitsandbytes', 'LLM Evaluation'],
      results: [
        { value: '−21%', label: 'Domain Perplexity' },
        { value: '4.6×', label: 'ROUGE-L Gain from QLoRA' },
        { value: '0.14%', label: 'Weights Trained in SFT' },
      ],
      steps: [
        {
          title: 'Layout-Aware Corpus from 14 AWS Guides',
          description: 'Extracted 32,284 PDF pages with PyMuPDF as positioned text blocks, removed headers and footers by position, and rebuilt real topic documents from the PDF bookmarks instead of page breaks. Cleaning (length, structural, repetition, exact and near-duplicate, language filters) took 4,066 documents down to 3,841 and 6.1 M words to 5.5 M.',
          learnings: [
            'Pages are a printing artefact: rebuilding documents from bookmarks keeps topics whole, so BOS/EOS markers mark real document boundaries.',
            'A naive cleaner would have broken domain tokens. Keeping line-end hyphens preserved values such as `us-east-2`, and table cells such as `TCP 22` survived.',
            'The repetition filter (duplicated paragraphs or characters) had the largest impact, removing giant spec tables that would otherwise dominate the token budget.',
          ],
        },
        {
          title: 'Tokenisation, Packing and Replay',
          description: 'Tokenised with the model\'s own Qwen2.5 tokenizer, added BOS/EOS, and packed into 2,048-token sequences: 9.26 M domain tokens, 4,282 training sequences, plus held-out and unseen-guide splits. Mixed in 5% general text (WikiText-103) as replay.',
          learnings: [
            'Never train a custom tokenizer for continued pretraining: the embeddings are tied to the original vocabulary.',
            'A small share of general-text replay is the standard, cheap defence against catastrophic forgetting.',
            'Holding out an entire guide (AWS Direct Connect) measures generalisation to unseen AWS material, not just memorisation.',
          ],
        },
        {
          title: 'Full-Parameter Continued Pretraining',
          description: 'Trained all 1.54 B parameters for one epoch (265 steps, 32,768 tokens per step) with AdamW at LR 2e-5, cosine decay with 5% warm-up, fp32 master weights with bf16 autocast and gradient checkpointing: 36 GiB peak memory and about 22 minutes on one L40S.',
          learnings: [
            'A pretrained model should start at loss 2–4; a start near ln(vocab) ≈ 11.9 would mean the weights did not load. Training started at 1.57 and ended at 1.28.',
            'A low peak LR, warm-up, cosine decay and a single epoch adapt the model to the domain while limiting forgetting.',
            'Pure-bf16 AdamW can round away 2e-5-sized updates, which is why fp32 master weights matter here.',
          ],
        },
        {
          title: 'Evaluation: Perplexity and Forgetting',
          description: 'Held-out AWS perplexity fell from 5.13 to 4.04 (−21%) and the unseen Direct Connect guide from 5.10 to 4.31 (−15%). WikiText-2 perplexity also improved slightly (9.25 → 8.70) and all five general-knowledge prompts stayed correct.',
          learnings: [
            'Perplexity on an unseen guide shows the model learned AWS concepts, not just the training pages.',
            'CPT fixed knowledge (no more invented Elastic IP steps) but not behaviour: the model still kept writing documentation-style text instead of answering.',
          ],
        },
        {
          title: 'Synthetic Instruction Data with a Teacher LLM',
          description: 'Used Qwen2.5-3B-Instruct as a local teacher to write factual, procedural and comparative Q&A pairs from passages in the guides\' "Troubleshoot…" sections only, then filtered them with heuristic checks and a manual spot check: 1,671 pairs (1,338 train / 333 eval).',
          learnings: [
            'Grounding generation in troubleshooting sections keeps answers tied to documented fixes.',
            'Checking template diversity (largest template share 16.7%) avoids teaching the model one phrasing.',
          ],
        },
        {
          title: 'QLoRA Instruction Tuning',
          description: 'Loaded the CPT checkpoint in 4-bit NF4 with double quantisation (1.05 GiB vs 2.88 GiB in bf16) and trained a LoRA adapter (r = 16, α = 32, q/v projections; 2.18 M weights = 0.14%) with paged AdamW 8-bit. Loss was computed on answer tokens only.',
          learnings: [
            'Masking the prompt so only the answer and `<|im_end|>` are trained teaches the model when to stop.',
            'Answer-token eval loss fell from 2.16 to 1.44, ROUGE-L rose from 0.067 to 0.309, and 100% of answers now stop on their own (from 0%), at 40 words instead of 215.',
            'CPT adds knowledge, SFT adds behaviour: the two stages solve different problems, which is why LLMs are trained in phases.',
          ],
        },
      ],
    },
    {
      id: 'financial-document-search',
      category: 'ml',
      title: 'Financial Document Search Engine: Classical IR over 6,102 OCR\'d Report Pages',
      summary: 'Built a search engine for financial and legal analysts over 163 company annual reports that came as page images with no text. I OCR\'d all 6,102 pages with a measured quality audit, built a label-verified golden set, implemented inverted and positional indexes with Boolean, phrase and proximity search, and tuned TF-IDF and BM25 through a 10-run ablation. Evaluated on 1,000 held-out questions; inside the right report, BM25 ranks the answer page first 62% of the time.',
      image: 'Projects/Financial-Document-Search/overview.png',
      imageAlt: 'Pipeline from annual-report page images through OCR, a golden set, inverted and positional indexes and BM25 ranking, with an example goodwill query and its top results.',
      github: 'https://github.com/shray028/financial-document-search',
      tags: ['Python', 'Information Retrieval', 'BM25', 'TF-IDF', 'Tesseract OCR', 'Evaluation'],
      results: [
        { value: '6,102', label: 'Pages OCR\'d & Indexed' },
        { value: '0.548', label: 'Recall@10 (Held-Out)' },
        { value: '0.752', label: 'MRR Within Report' },
      ],
      steps: [
        {
          title: 'OCR with a Measured Quality Audit',
          description: 'The MMDocIR TAT-DQA pages are images with no text column, so I ran Tesseract 5 on every page (mean confidence 93.1). Quality was measured automatically on all pages: confidence, junk tokens, non-dictionary words, single letters, and fact recall, the share of TAT-DQA answer strings found on the labelled page.',
          learnings: [
            'Sampling flagged pages revealed four failure types (rotated tables, dot leaders, low contrast, picture regions), each with its own targeted fix.',
            'Two fixes raised confidence while deleting real words. Measuring each fix only on the pages it touched exposed regressions the corpus averages hid.',
            'Final result: fact recall 0.939 → 0.942 and flagged pages 470 → 324.',
          ],
        },
        {
          title: 'A Golden Set I Could Trust',
          description: 'Cleaned the questions, verified every relevance label against the page using the TAT-DQA answer facts (650 off-by-one labels removed), split validation and test by report so no company appears in both, and sampled 500 validation and 1,000 test questions stratified by evidence and answer type, each tagged with 12 categories.',
          learnings: [
            'Scoring a system against a wrong label punishes it for being right, so label verification comes before any tuning.',
            'A report-level split stops tuning from quietly learning a company\'s vocabulary.',
          ],
        },
        {
          title: 'Finance-Aware Preprocessing',
          description: 'One preprocess() function for both pages and queries: numbers like 1,234,567 stay one token, U.S. becomes us, non-current becomes noncurrent, and % becomes percent. The vocabulary shrank from 134,506 raw whitespace tokens to 78,168 meaningful terms.',
          learnings: [
            'Stemming and lemmatisation both hurt on financial text: Porter cost 0.04 Recall@10 by merging terms like operating and operations.',
            'Generic punctuation stripping breaks $4,668,000 into three tokens; keeping numbers whole matters in finance.',
          ],
        },
        {
          title: 'Indexes, Boolean, Phrase and Proximity Search',
          description: 'Built a positional index (3.21× the size of the plain inverted index), Boolean AND/OR/NOT with brackets and wildcards, df-ordered merging with skip-style binary search, exact phrase search over an unstemmed index, and NEAR/k proximity queries for legal wording such as indemnif* NEAR/5 breach.',
          learnings: [
            'Processing the rarest term first cut merge work by 32–96% with identical results.',
            'Positional checks removed 74% of false matches for "consolidated statements of cash flows".',
            'Boolean search is feast or famine: AND of all words returned nothing for 22% of questions, OR returned a median of 5,850 pages.',
          ],
        },
        {
          title: 'Ranking, Tuning and a 10-Run Ablation',
          description: 'Implemented TF-IDF in SMART notation (lnc.ltc beat ltc.ltc, nnc.ntc and scikit-learn\'s defaults) and BM25 as a sparse matrix product, checked against rank_bm25, so a 165-point k1 × b grid runs in seconds. Each ablation run changed one thing; validation Recall@10 rose from 0.492 to 0.596.',
          learnings: [
            'Automatically detecting question-template words ("change", "percentage") and dropping them from queries was one of the biggest single gains.',
            'A small finance thesaurus (revenue/sales/turnover) did not help on these narrow questions, so it was kept out of the final system.',
            'Tuned BM25 (k1 = 1.0, b = 1.0) reached Recall@10 0.548 and MRR 0.343 on the 1,000 test questions, ahead of TF-IDF (0.520, 0.308).',
          ],
        },
        {
          title: 'Failure Analysis and Roadmap',
          description: 'Broke results down by the 12 question categories and ranked pages inside the correct report. Inside the right report, BM25 puts the answer first 61.9% of the time and in the top 5 for 92.9% (MRR 0.752 vs 0.104 random).',
          learnings: [
            'The hard part is finding the right company: questions never name it, and generic questions score MRR 0.231 vs 0.652 for specific ones.',
            'This points directly to the next phases: dense retrieval, cross-encoder re-ranking and multimodal page embeddings.',
          ],
        },
      ],
    },
    {
      id: 'airline-dataops-pipeline',
      category: 'ml',
      title: 'Cloud DataOps Pipeline with REST API Access (Prefect Cloud)',
      summary: 'Built a scheduled, observable data pipeline on Prefect Cloud for 129,880 airline-satisfaction records. Every two minutes it enforces a data contract, preprocesses the data, runs a full EDA with a baseline model and publishes 13 report artifacts. Everything about the running application (deployments, runs, task runs, logs, artifacts) is readable and triggerable through the Prefect Cloud REST API, tested with a Python client, a 52-test Postman collection and GitHub Actions CI.',
      image: 'Projects/Airline-DataOps-Pipeline/overview.png',
      imageAlt: 'Prefect Cloud scheduling a pipeline of Kaggle data, data contract, preprocessing, EDA and monitoring every two minutes, with API status codes and key metrics.',
      github: 'https://github.com/shray028/Airline-Passenger-Satisfaction-DataOps-Pipeline-on-Prefect-Cloud-with-API-Access',
      tags: ['Python', 'Prefect', 'REST API', 'Postman', 'GitHub Actions', 'pandas', 'scikit-learn'],
      results: [
        { value: '2 min', label: 'Scheduled Interval' },
        { value: '52/52', label: 'API Tests Passing' },
        { value: '96.1%', label: 'Baseline Accuracy' },
      ],
      steps: [
        {
          title: 'Orchestration Design',
          description: 'Structured the pipeline as a parent flow with two sub-flows (preprocessing and EDA) and 16 tasks, with configuration (paths, schema, thresholds, schedule) kept in one module. Deployed it with an interval schedule so a new run starts every 120 seconds; each run takes about 19 seconds.',
          learnings: [
            'Sub-flows give each stage its own state, logs and timing on the dashboard, which makes failures easy to locate.',
            'Keeping thresholds and the schema in config means the same code can run against a new data drop without edits.',
          ],
        },
        {
          title: 'Data Contract and Quality Gates',
          description: 'Before any processing, the pipeline validates the expected columns, allowed categorical values, volume (≥ 100 k rows) and completeness (≤ 5% nulls per column). Hard failures stop the run; warnings are published as a `data-quality-gates` artifact.',
          learnings: [
            'Failing fast on a broken contract is cheaper than discovering bad data in a model or a dashboard later.',
            'Separating hard failures from warnings keeps the schedule running while still surfacing data drift.',
          ],
        },
        {
          title: 'Preprocessing and EDA',
          description: 'Produced summary statistics, a missing-value report and median imputation (393 nulls, all in arrival delay), dtype checks, and min-max and z-score normalisation with verification. The EDA covers Pearson and Spearman correlation, chi-square and Cramér\'s V, ANOVA, binning, encoding, random-forest and mutual-information importance, and 14 charts.',
          learnings: [
            'Median imputation is robust to the heavy right skew of delay columns, where the mean is pulled up by rare long delays.',
            'Online boarding, in-flight Wi-Fi, travel class and business travel were the strongest drivers of satisfaction on both importance measures.',
            'A random-forest baseline reached 96.1% accuracy and 0.994 ROC-AUC on the 25,976-row test split (logistic regression: 87.1%).',
          ],
        },
        {
          title: 'Observability',
          description: 'Each run publishes 13 Prefect artifacts (run report, quality gates, statistics, imputation log, correlations, feature importance, model metrics, run history) and writes rotating local logs, so every run can be audited from the dashboard.',
          learnings: [
            'A run-history table (duration, rows, missing values, accuracy, status) turns a scheduled job into something you can monitor over time.',
          ],
        },
        {
          title: 'REST API Access and Testing',
          description: 'Wrote a Python client and a 14-request Postman collection that read flows, deployment and schedule, run history and counts, task runs, logs and artifacts, and trigger a new run through the API. Credentials come from the Prefect profile or environment, never from code. All 52 Postman tests passed with an average response time under 400 ms.',
          learnings: [
            'Testing the error paths matters as much as the happy path: the suite deliberately checks 404 (unknown deployment), 422 (invalid body) and 401 (bad API key).',
            'Tests assert status code, response time and content, so a silently empty response still fails.',
          ],
        },
        {
          title: 'CI/CD with GitHub Actions',
          description: 'Unit tests for the transformation logic run on every push and pull request; on `main`, the workflow then triggers a Prefect Cloud deployment run, and skips that step cleanly when the API secrets are not configured.',
          learnings: [
            'Calling task functions through `.fn` lets the logic be tested as plain Python without a Prefect server.',
            'Guarding the deploy step on secrets keeps forks and pull requests green without leaking credentials.',
          ],
        },
      ],
    },
    {
      id: 'bike-sharing',
      category: 'ml',
      title: 'End to End Machine Learning Pipeline from Scratch',
      summary: 'Built a complete supervised regression pipeline to predict hourly bike rental demand — from raw CSV data all the way to Kaggle submission. Covers EDA, feature engineering with cyclical encodings, regularised regression, hyperparameter tuning, and residual diagnostics. Achieved a 69% reduction in prediction error.',
      image: 'Projects/Bike-Sharing-Demand-Prediction/1_slider.png',
      github: 'https://github.com/shray028/Bike-Sharing-Demand-Prediction',
      tags: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'matplotlib'],
      results: [
        { value: '69%', label: 'RMSLE Reduction' },
        { value: '0.39', label: 'Best RMSLE' },
        { value: '25', label: 'Engineered Features' },
      ],
      steps: [
        {
          title: 'Data Ingestion & Inspection',
          description: 'Loaded 10,450 hourly records from the Kaggle Bike Sharing dataset (Washington D.C.). Inspected all 12 columns for data types, missing values, and distribution characteristics. Identified that the dataset was clean with no missing values.',
          learnings: [
            'Identified `casual` and `registered` as leaky features — they directly sum to the target `count` and are absent in the test set. Dropped both immediately to prevent data leakage.',
            'Recognised `datetime` was stored as a string and needed parsing before any time-based feature extraction.',
            'Confirmed integer-encoded categoricals (`season`, `weather`) needed contextual treatment, not numeric scaling.',
          ],
        },
        {
          title: 'Exploratory Data Analysis & Insights',
          description: 'Performed correlation analysis, scatter plots for continuous features, jitter plots for categoricals, and hour-based demand analysis. Explored the target distribution and its implications for modeling.',
          learnings: [
            'Discovered extreme multicollinearity between `temp` and `atemp` (Pearson r = 0.98). Dropped `temp`, kept `atemp` to avoid redundant features.',
            'Found bimodal demand peaks at 7–9 AM and 5–7 PM (commuting hours) — a critical signal for feature engineering.',
            'The target `count` is heavily right-skewed. Applying `log(count + 1)` yields a near-symmetric distribution, which is better suited for linear models and directly optimises the RMSLE metric.',
          ],
        },
        {
          title: 'Feature Engineering',
          description: 'Built a comprehensive feature engineering pipeline that extracts time-based components, applies cyclical sin/cos encoding, creates behavioral binary flags, and constructs interaction features. Expanded the feature set from 10 raw features to 25 engineered features.',
          learnings: [
            'Cyclical encoding (sin/cos) preserves the circular nature of time — hour 23 and hour 0 are adjacent in reality but numerically distant. This encoding fixes that for linear models.',
            'Rush-hour and peak-hour flags directly encode real-world commuting behavior that strongly correlates with rental demand.',
            'Interaction terms like `temp × humidity` and `workingday × hour` capture multiplicative effects that linear models cannot learn on their own.',
          ],
        },
        {
          title: 'Preprocessing & Data Splitting',
          description: 'Set up the final modeling pipeline with an 80/20 train-validation split, log-transformed target, StandardScaler normalisation, and cross-validated feature selection. Ensured no information leakage between train and validation sets.',
          learnings: [
            'StandardScaler must be fit only on training data — applying `fit_transform()` on the full dataset before splitting would leak validation statistics into training.',
            'Training on `log(count + 1)` directly optimises the same objective as the RMSLE evaluation metric. Predictions are back-transformed using `expm1()`.',
            'Cross-validated feature selection confirmed that the engineered features significantly outperform raw-only features.',
          ],
        },
        {
          title: 'Modeling & Hyperparameter Tuning',
          description: 'Trained five progressively complex models: vanilla Linear Regression, log-transformed Linear Regression, Ridge and Lasso with GridSearchCV (5-fold CV, 6 alpha values), and Polynomial(degree=2) + Ridge. Each step demonstrated measurable improvement.',
          learnings: [
            'Ridge (L2) regularisation penalises large coefficients and reduces overfitting. Lasso (L1) can drive coefficients to exactly zero, performing implicit feature selection.',
            'GridSearchCV with 5-fold cross-validation tested 30 model fits per regularisation method to find optimal alpha — balancing bias and variance systematically.',
            'Polynomial(2) expansion creates hundreds of degree-2 terms (squares and pairwise interactions). Ridge regularisation is critical here to control this high-dimensional space.',
          ],
        },
        {
          title: 'Evaluation & Final Submission',
          description: 'Performed residual analysis on the best model (Polynomial + Ridge), generated diagnostic plots, compared all models in a results table, and retrained on the full dataset before generating Kaggle submission predictions.',
          learnings: [
            'Residuals were approximately centered at zero with no strong systematic patterns — confirming the model captures the main structure in the data.',
            'The best model achieved RMSLE ≈ 0.39, a 69% improvement over the baseline (RMSLE ≈ 1.27). Each pipeline stage — log transform, better features, regularisation, polynomial expansion — contributed measurably.',
            'Final predictions were clipped to non-negative values and rounded to integers, since bike rental counts must be whole positive numbers.',
          ],
        },
      ],
    },
    {
      id: 'breast-cancer',
      category: 'ml',
      title: 'Breast Cancer Classification & Deployment',
      summary: 'Trained and compared six ML classifiers (Logistic Regression, Decision Tree, KNN, Naive Bayes, Random Forest, XGBoost) on the Wisconsin Breast Cancer dataset to predict malignant vs. benign tumors. Built an interactive Streamlit web app for real-time prediction, model comparison, and evaluation on unseen test data. Random Forest achieved the highest accuracy at 97.4% with an MCC of 0.94.',
      image: 'Projects/Breast-cancer-app/single_slider.png',
      github: 'https://github.com/shray028/Breast-cancer-app',
      tags: ['Python', 'scikit-learn', 'XGBoost', 'Streamlit', 'Plotly'],
      results: [
        { value: '97.4%', label: 'Best Accuracy' },
        { value: '0.944', label: 'Best MCC' },
        { value: '6', label: 'Models Compared' },
      ],
      steps: [
        {
          title: 'Data Loading & Preprocessing',
          description: 'Loaded 569 samples with 30 numerical features from the Wisconsin Breast Cancer dataset. Encoded the target (Malignant = 1, Benign = 0), dropped the ID column, performed a stratified 80/20 train-test split, and applied StandardScaler fitted only on training data.',
          learnings: [
            'Stratified splitting preserves class distribution in both train and test sets — critical for imbalanced medical datasets where the minority class (malignant) must be well-represented.',
            'StandardScaler was fit exclusively on training data to prevent information leakage from test samples into the scaling statistics.',
            'Exported a separate test_data.csv for use in the Streamlit deployment app, keeping evaluation fully independent from training.',
          ],
        },
        {
          title: 'Multi-Model Training',
          description: 'Trained six classifiers — Logistic Regression, Decision Tree, KNN (k=5), Gaussian Naive Bayes, Random Forest (300 estimators, max_depth=6), and XGBoost (learning_rate=0.05, max_depth=3). Each model was serialised with pickle for deployment.',
          learnings: [
            'Ensemble methods (Random Forest, XGBoost) outperformed single learners by reducing variance and capturing complex feature interactions.',
            'Logistic Regression performed surprisingly well (96.5% accuracy), confirming the dataset is highly linearly separable — a useful baseline insight before reaching for complex models.',
            'Decision Tree showed the weakest generalisation due to overfitting without depth restriction, highlighting why pruning and ensemble strategies matter.',
          ],
        },
        {
          title: 'Evaluation & Model Comparison',
          description: 'Evaluated all six models on the held-out test set using Accuracy, AUC, Precision, Recall, F1, and Matthews Correlation Coefficient (MCC). Compared results side-by-side to select the best performer.',
          learnings: [
            'Random Forest achieved the best overall balance: 97.4% accuracy, 0.994 AUC, and the highest MCC (0.944) — indicating strong performance across both classes.',
            'XGBoost and Random Forest both reached perfect precision (1.00) on the malignant class, meaning zero false positives, but slightly lower recall shows a few malignant cases were missed.',
            'Naive Bayes had a high AUC (0.989) but the lowest recall — the conditional independence assumption breaks down with highly correlated tumor measurements like radius, perimeter, and area.',
          ],
        },
        {
          title: 'Recall vs. Precision in Medical Context',
          description: 'Analysed the clinical implications of precision-recall trade-offs. In cancer screening, missing a malignant tumor (false negative) is far more dangerous than a false alarm (false positive).',
          learnings: [
            'Recall (sensitivity) was prioritised over precision for final model selection — in a medical setting, failing to detect cancer can be life-threatening.',
            'Random Forest achieved the best recall among ensemble models (92.9%), while Logistic Regression matched it, making both clinically viable choices.',
            'MCC was used as the primary ranking metric because it accounts for all four confusion matrix quadrants and is robust to class imbalance — unlike accuracy alone.',
          ],
        },
        {
          title: 'Streamlit Deployment',
          description: 'Built and deployed an interactive Streamlit web application that allows users to upload test CSV data, select a trained model, view predictions, and examine evaluation metrics with Plotly-powered confusion matrices and classification reports.',
          learnings: [
            'Persisted all trained models as pickle files and the scaler separately, so the app loads pre-trained artifacts without retraining — keeping deployment lightweight.',
            'Streamlit\'s reactive model made it easy to wire up model selection, CSV upload, and live metric display without writing any frontend JavaScript.',
            'Added Plotly-based confusion matrix visualisation so users can visually inspect where each model succeeds and fails across the two classes.',
          ],
        },
      ],
    },
    {
      id: 'linear-vs-mlp',
      category: 'ai',
      title: 'Linear Models vs MLPs — Built from Scratch',
      summary: 'Implemented Logistic Regression and a Multi-Layer Perceptron entirely from scratch using only NumPy to classify heart disease on the Kaggle Heart Disease dataset (1,025 samples, 13 features). No sklearn models were used — forward propagation, backpropagation, gradient descent, and all evaluation metrics were hand-coded. The MLP (architecture [13, 16, 8, 1]) improved recall from 92.4% to 95.2% over the baseline, demonstrating how even a shallow neural network captures non-linear feature interactions that a linear classifier misses.',
      image: 'Projects/Linear-Models-vs-MLPs/single_slider.png',
      github: 'https://github.com/shray028/Linear-Models-vs-MLPs',
      tags: ['Python', 'NumPy', 'From Scratch', 'Neural Networks', 'matplotlib'],
      results: [
        { value: '95.2%', label: 'MLP Recall' },
        { value: '0.85', label: 'MLP F1 Score' },
        { value: '0', label: 'sklearn Models Used' },
      ],
      steps: [
        {
          title: 'Dataset Selection & Preprocessing',
          description: 'Loaded the Kaggle Heart Disease dataset (1,025 samples, 13 features) for binary classification. Performed an 80/20 stratified train-test split and standardised features using mean and standard deviation computed from training data only.',
          learnings: [
            'Chose a dataset with ≥500 samples and ≥5 features to ensure meaningful training and generalisation evaluation — small datasets amplify overfitting and make metric comparisons unreliable.',
            'Feature scaling was critical for gradient-based models — without standardisation, features like cholesterol (100s) would dominate gradients over binary features like sex (0/1).',
            'Stratified splitting preserved the class balance (~55% disease positive) in both train and test sets, preventing biased evaluation.',
          ],
        },
        {
          title: 'Baseline Logistic Regression — From Scratch',
          description: 'Built a single-neuron logistic regression classifier from scratch: sigmoid activation, binary cross-entropy loss, and batch gradient descent with manual gradient computation. Trained for 500 iterations at learning rate 0.01.',
          learnings: [
            'Implemented the full forward pass (z = Xw + b, σ(z)), BCE loss, and gradient formulas (dw = X^T(p−y)/N, db = Σ(p−y)/N) by hand — reinforcing the math behind every sklearn call.',
            'The baseline achieved 81.0% accuracy and 92.4% recall, confirming the dataset has a roughly linear decision boundary — a strong baseline before adding complexity.',
            'Clipping sigmoid input to [−500, 500] prevented numerical overflow in exp() — a practical detail that textbooks skip but crashes real code.',
          ],
        },
        {
          title: 'MLP Implementation — From Scratch',
          description: 'Built a configurable Multi-Layer Perceptron with architecture [13, 16, 8, 1] using only NumPy. Implemented He initialisation, ReLU hidden activations, sigmoid output, full forward and backward propagation, and gradient descent parameter updates.',
          learnings: [
            'He initialisation (W ~ N(0, √(2/n_in))) prevents vanishing/exploding gradients in ReLU networks — using plain random init caused the loss to plateau early.',
            'Backpropagation required careful shape management: each layer\'s gradient depends on the transposed weight matrix of the next layer, and off-by-one dimension errors are the most common bug.',
            'The MLP was significantly more sensitive to hyperparameters than logistic regression — too high a learning rate caused oscillating loss, too low meant convergence took thousands of extra epochs.',
          ],
        },
        {
          title: 'Evaluation Metrics — From Scratch',
          description: 'Implemented confusion matrix computation (TP, TN, FP, FN), accuracy, precision, recall, and F1 score manually without sklearn. Evaluated both models on the held-out test set.',
          learnings: [
            'The MLP improved recall from 92.4% to 95.2% — in a medical context, this means fewer missed heart disease cases, which is the clinically important metric.',
            'Precision dropped slightly for the MLP, indicating a precision-recall trade-off: the network was more aggressive at predicting disease, catching more true positives but also adding a few false positives.',
            'Writing metrics from scratch made the TP/FP/FN/TN definitions concrete — it\'s easy to confuse precision and recall until you manually count the quadrants.',
          ],
        },
        {
          title: 'Training Dynamics & Analysis',
          description: 'Plotted training loss curves, accuracy progression, and performance comparison charts. Analysed convergence behaviour, training time trade-offs, and when the added complexity of an MLP is justified.',
          learnings: [
            'Logistic regression converged in ~500 epochs and trained in under a second. The MLP needed 1,600+ epochs and was orders of magnitude slower — a concrete lesson in the bias-variance-compute trade-off.',
            'The MLP loss curve showed the network continued learning non-linear patterns long after the baseline had plateaued, confirming that hidden layers capture feature interactions (e.g., chest pain × exercise angina) that a linear boundary cannot.',
            'Overall conclusion: on structured tabular data with mild non-linearity, a shallow MLP offers modest but real improvement over logistic regression — but the linear baseline remains competitive and far more interpretable.',
          ],
        },
      ],
    },
    {
      id: 'cnn-image-classification',
      category: 'ai',
      title: 'CNN for Image Classification — Custom vs Transfer Learning',
      summary: 'Built a custom 4-layer CNN from scratch in PyTorch and compared it against a fine-tuned ResNet18 on the Kaggle Cats vs Dogs dataset (25,000 images). Both architectures use Global Average Pooling instead of large fully-connected layers. The transfer learning model outperformed the custom CNN in accuracy, precision, recall, and F1 — while training faster thanks to frozen backbone weights. The project demonstrates the full deep learning workflow: data augmentation, training loops, evaluation, confusion matrices, and a structured model comparison.',
      image: 'Projects/CNN-for-Image-Classification/single_slider.png',
      github: 'https://github.com/shray028/CNN-for-Image-Classification',
      tags: ['Python', 'PyTorch', 'ResNet18', 'CNN', 'Transfer Learning'],
      results: [
        { value: '2', label: 'Models Compared' },
        { value: 'GAP', label: 'Pooling Strategy' },
        { value: '25K', label: 'Images' },
      ],
      steps: [
        {
          title: 'Dataset Loading & Exploration',
          description: 'Downloaded the Kaggle Cats vs Dogs dataset (~25,000 images, 2 classes). Explored class distribution, visualised sample images, and computed image statistics (min/max dimensions, channel means). Confirmed the dataset is balanced, justifying accuracy as the primary metric.',
          learnings: [
            'Verified balanced class distribution (~12,500 per class), which means accuracy is a reliable metric — no need for weighted F1 or stratified sampling adjustments.',
            'Raw images had highly variable resolutions — some as small as 30×30, others over 500×500 — making a fixed resize to 224×224 essential before batching.',
            'A small number of corrupt/truncated files existed in the dataset and had to be filtered out during loading to prevent runtime crashes in the data pipeline.',
          ],
        },
        {
          title: 'Data Preprocessing & Augmentation',
          description: 'Resized all images to 224×224, normalised with ImageNet channel means/stds, and applied training-time augmentation (random horizontal flips, random rotations). Used an 85/15 train-test split with PyTorch DataLoaders for batched GPU loading.',
          learnings: [
            'Normalising with ImageNet statistics (mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]) is essential when using pretrained ResNet — the backbone expects inputs in this distribution.',
            'Data augmentation (flips, rotations) was applied only to the training set — augmenting test data would corrupt evaluation by introducing artificial variance in predictions.',
            'PyTorch DataLoaders with num_workers and pin_memory significantly sped up GPU utilisation by overlapping data loading with forward/backward passes.',
          ],
        },
        {
          title: 'Custom CNN Architecture',
          description: 'Designed a 4-block CNN in PyTorch: Conv(3→32)→ReLU→MaxPool, Conv(32→64)→ReLU→MaxPool, Conv(64→128)→ReLU, Conv(128→256)→ReLU, followed by Global Average Pooling and a single Linear(256→2) classifier. Trained for 15 epochs with Adam (lr=0.001) and CrossEntropyLoss.',
          learnings: [
            'Global Average Pooling (GAP) replaces large fully-connected layers by averaging each feature map to a single value — drastically reducing parameters and acting as a structural regulariser against overfitting.',
            'Progressively doubling filter counts (32→64→128→256) lets early layers capture edges and textures while deeper layers learn higher-level patterns like ears and eyes.',
            'Using only 2 MaxPool layers (224→112→56) followed by GAP gave sufficient spatial reduction without losing too much spatial detail in the intermediate feature maps.',
          ],
        },
        {
          title: 'Transfer Learning with ResNet18',
          description: 'Loaded a pretrained ResNet18, froze all backbone layers, stripped the original avgpool + FC head, and attached a custom classification head: GAP → Linear(512→256) → ReLU → Dropout(0.4) → Linear(256→2). Only the new head was trained, using Adam and CrossEntropyLoss.',
          learnings: [
            'Freezing the backbone and using torch.no_grad() during the forward pass through ResNet eliminated gradient computation for millions of parameters — cutting training time substantially.',
            'Setting the backbone to eval mode was critical because ResNet contains BatchNorm layers — in train mode, BN would update running statistics using the new dataset, degrading the pretrained feature quality.',
            'Dropout(0.4) in the classification head prevented the small trainable head from overfitting to the training set, especially since the frozen features are already highly expressive.',
          ],
        },
        {
          title: 'Evaluation & Model Comparison',
          description: 'Evaluated both models on the held-out test set using accuracy, precision, recall, and F1. Generated confusion matrices and plotted training loss/accuracy curves. Compared convergence speed, parameter counts, and training time side-by-side.',
          learnings: [
            'Transfer learning outperformed the custom CNN across all metrics — pretrained ImageNet features already encode rich visual representations that a 15-epoch custom CNN cannot learn from scratch.',
            'The custom CNN\'s loss curve showed it was still improving at epoch 15, suggesting more epochs or a learning rate scheduler could close the gap — but training time would increase significantly.',
            'GAP made both models lightweight at the classification stage, but the custom CNN had far fewer backbone parameters — showing that architecture depth and pretrained knowledge matter more than parameter count alone.',
          ],
        },
      ],
    },
    {
      id: 'stock-price-forecasting',
      category: 'ai',
      title: 'Stock Price Forecasting — LSTM vs Transformer',
      summary: 'Implemented a stacked LSTM and a Transformer encoder from scratch in PyTorch to forecast AMX stock closing prices. Built custom sinusoidal positional encodings, multi-head self-attention, and sequence windowing — no pretrained models used. The Transformer achieved lower RMSE and higher R² than the LSTM, demonstrating how attention mechanisms capture long-range temporal dependencies more effectively than recurrent gating. Includes inverse-scaled evaluation, residual diagnostics, and a structured architecture comparison.',
      image: 'Projects/stock-Price-Forecasting/single_slider.png',
      github: 'https://github.com/shray028/stock-Price-Forecasting',
      tags: ['Python', 'PyTorch', 'LSTM', 'Transformer', 'Time Series'],
      results: [
        { value: '2', label: 'Models Compared' },
        { value: 'RMSE', label: 'Primary Metric' },
        { value: 'R²', label: 'Best: Transformer' },
      ],
      steps: [
        {
          title: 'Dataset Loading & Time Series Exploration',
          description: 'Loaded AMX stock price data from a hosted CSV. Explored the closing price series, checked for trends and stationarity, and visualised the full price history. Selected RMSE as the primary metric because it penalises large prediction errors — critical in financial forecasting.',
          learnings: [
            'Stock price data is inherently non-stationary (trending upward/downward over time), which means models must learn from relative changes and patterns rather than absolute levels.',
            'RMSE was chosen over MAE because squaring amplifies large errors — in stock trading, a single large misprediction can be far more costly than many small ones.',
            'Visualising the full time series revealed regime changes (volatile vs calm periods) that any model would need to adapt to during different test windows.',
          ],
        },
        {
          title: 'Preprocessing & Sequence Creation',
          description: 'Applied MinMaxScaler to normalise prices to [0, 1], created sliding-window sequences with a configurable lookback length and prediction horizon, and performed a temporal (non-shuffled) train-test split to prevent future data leakage.',
          learnings: [
            'Temporal splitting is mandatory for time series — random shuffling would leak future price information into training, producing unrealistically good metrics that collapse in production.',
            'MinMaxScaler was chosen over StandardScaler because stock prices are bounded and non-negative, making [0,1] normalisation more natural and preserving the proportional relationships.',
            'Sequence length (lookback window) directly controls how much history each prediction sees — too short misses trends, too long adds noise and slows training.',
          ],
        },
        {
          title: 'Stacked LSTM Implementation',
          description: 'Built a 2-layer stacked LSTM in PyTorch with hidden sizes [64, 32], dropout between layers, and a final Linear head. Trained with Adam (lr=0.001) and MSELoss. Used only the last timestep output from the second LSTM for prediction.',
          learnings: [
            'Stacking two LSTM layers lets the second layer learn higher-level temporal abstractions from the first layer\'s output sequence — similar to how deeper CNN layers learn progressively abstract features.',
            'Taking only the last timestep output (out[:, -1, :]) for prediction forces the network to compress the entire lookback window into a fixed-size representation — a bottleneck that encourages learning the most informative temporal features.',
            'Dropout between LSTM layers acts as temporal regularisation — randomly zeroing hidden units prevents the network from memorising specific price sequences seen during training.',
          ],
        },
        {
          title: 'Transformer Encoder with Positional Encoding',
          description: 'Implemented a Transformer encoder with custom sinusoidal positional encodings (sin/cos), input projection to d_model dimensions, multi-head self-attention, feedforward layers, and a final Linear output. No pretrained weights — built entirely from PyTorch primitives.',
          learnings: [
            'Sinusoidal positional encoding (PE(pos, 2i) = sin(pos/10000^(2i/d))) injects order information without learnable parameters — essential because Transformers process all positions in parallel and have no built-in notion of sequence order.',
            'Multi-head attention computes relevance scores between all time steps simultaneously, allowing the model to directly attend to distant past events — unlike LSTMs which must propagate information step-by-step through hidden states.',
            'The input projection (Linear(n_features → d_model)) maps raw features into the attention space — the Transformer operates in d_model dimensions throughout, so this alignment step is structurally necessary.',
          ],
        },
        {
          title: 'Evaluation & Architecture Comparison',
          description: 'Evaluated both models on the held-out test set using MAE, RMSE, MAPE, and R². Inverse-transformed predictions back to original price scale for meaningful comparison. Plotted actual vs predicted curves, residual distributions, and training loss convergence for both architectures side-by-side.',
          learnings: [
            'The Transformer achieved lower RMSE and higher R² than the LSTM, confirming that attention-based global dependency modelling outperforms sequential gating on this dataset — especially for capturing long-range price patterns.',
            'The Transformer had significantly more parameters and longer training time than the LSTM — a concrete demonstration that attention\'s superior modelling power comes with higher computational cost.',
            'Residual analysis showed both models produced approximately zero-mean residuals, but the Transformer\'s residual distribution was tighter (lower variance), indicating more consistent predictions across different market conditions.',
          ],
        },
      ],
    },
    {
      id: 'nlp-resume-classification',
      category: 'ml',
      title: 'Intelligent Resume Screening — Full NLP Pipeline',
      summary: 'Built a 7-phase NLP pipeline that classifies resumes into 24 job categories. Phases include an LSTM language model for next-word prediction, Word2Vec Skip-gram embeddings, spaCy POS tagging for skill extraction, a custom HMM with Viterbi decoding for POS and section segmentation, dependency parsing for SVO relationship extraction, and a soft-voting ensemble (LinearSVC + Random Forest + Logistic Regression) over a 10,211-feature stack (TF-IDF + Word2Vec + POS + parse features). The ensemble achieved 97%+ classification accuracy across 24 categories on 2,484 resumes.',
      image: 'Projects/NLP_resume_classification/single_slider.png',
      github: 'https://github.com/shray028/NLP_resume_classification',
      tags: ['Python', 'PyTorch', 'spaCy', 'Word2Vec', 'HMM', 'NLP'],
      results: [
        { value: '97%+', label: 'Ensemble Accuracy' },
        { value: '24', label: 'Job Categories' },
        { value: '7', label: 'Pipeline Phases' },
      ],
      steps: [
        {
          title: 'Phase 0 — Data Loading & Preprocessing',
          description: 'Loaded 2,484 resumes across 24 job categories from a Kaggle dataset. Cleaned HTML tags, URLs, emails, phone numbers, and special characters. Tokenised into words and sentences, label-encoded categories, and performed a stratified 80/20 train-test split.',
          learnings: [
            'Stratified splitting was essential because some categories (e.g., BPO with 22 samples, Automobile with 36) are severely underrepresented — random splitting could leave entire classes out of the test set.',
            'Dropping the Resume_html column immediately saved ~25 MB of RAM — a practical consideration when running on Colab\'s free tier with limited memory.',
            'Heavy NLP processing (lemmatisation, POS, parsing) was deferred to later phases rather than done upfront — this avoids wasting compute on features that might not be needed if earlier phases are cached.',
          ],
        },
        {
          title: 'Phase 1 — LSTM Neural Language Model',
          description: 'Trained a 2-layer LSTM language model (embedding dim=128, hidden dim=256, ~4.5M parameters) on the resume corpus for next-word prediction. Used sliding-window sequences of length 10 and evaluated with perplexity on the test set.',
          learnings: [
            'The LSTM language model learns resume-specific language patterns — given a prompt like "experienced in project", it predicts domain-relevant continuations like "management" or "development", confirming it captured the resume vocabulary.',
            'Perplexity on the test set measured how well the model generalises to unseen resume text — lower perplexity means the model assigns higher probability to the actual next words.',
            'LSTM was chosen over a Transformer for the language model because the moderate corpus size (~1.5M sequences) doesn\'t justify the attention mechanism\'s quadratic memory cost — LSTMs are more parameter-efficient at this scale.',
          ],
        },
        {
          title: 'Phase 2 & 3 — Word2Vec Embeddings & POS Tagging',
          description: 'Trained Word2Vec Skip-gram (dim=200) via Gensim on the resume corpus to produce dense word and document vectors. Applied spaCy\'s POS tagger to extract action verbs, skills/technologies (NOUN/PROPN + keyword matching), and qualifications from every resume.',
          learnings: [
            'TF-IDF-weighted document averaging produced better document vectors than simple mean pooling — weighting by term importance ensures rare but informative words (like specific technologies) contribute more to the resume\'s semantic representation.',
            'Skip-gram was chosen over CBOW because it better captures semantic relationships in moderate-sized corpora — important for distinguishing domain-specific terms like "kubernetes" vs "docker" vs "terraform".',
            'spaCy\'s POS tagger (~97% accuracy, 10x faster than NLTK) extracted structured features: skill count, action verb count, and qualification count per resume — turning unstructured text into numerical classification features.',
          ],
        },
        {
          title: 'Phase 4 & 5 — HMM & Dependency Parsing',
          description: 'Built a custom Hidden Markov Model with Viterbi decoding for POS tagging and resume section segmentation (HEADER, OBJECTIVE, EXPERIENCE, EDUCATION, SKILLS). Used spaCy dependency parsing to extract SVO triples, skill-experience links, and education information from dependency trees.',
          learnings: [
            'The custom HMM POS tagger was compared against spaCy\'s neural tagger — showing per-tag accuracy differences that highlight where probabilistic sequence models struggle vs neural approaches.',
            'HMM section segmentation treated resume sections as hidden states and word-level features (keywords, capitalisation, position) as observations — a classic application of sequence labelling to document structure.',
            'Dependency parsing extracted "who did what" relationships (SVO triples) and skill-action links — these structural features capture information that bag-of-words approaches like TF-IDF completely miss.',
          ],
        },
        {
          title: 'Phase 6 & 7 — Classification Ensemble & End-to-End Pipeline',
          description: 'Combined 10,211 features (TF-IDF 10K unigrams+bigrams, Word2Vec 200-dim, POS 7 features, parse 4 features) into a unified feature matrix. Trained LinearSVC (C=5.0), Random Forest (balanced class weights), and Logistic Regression (L2). Combined via soft voting ensemble. Built a unified analyze_resume() function that runs all 7 phases on raw text.',
          learnings: [
            'The soft voting ensemble achieved 97%+ accuracy by combining three complementary classifiers: LinearSVC excels on the high-dimensional sparse TF-IDF space, Random Forest captures non-linear feature interactions, and Logistic Regression provides well-calibrated probabilities.',
            'Feature ablation confirmed that TF-IDF alone reaches ~95% — the additional 2% from Word2Vec + POS + parse features represents the value of semantic and structural NLP over pure bag-of-words.',
            'The end-to-end pipeline processes a raw resume string through all 7 phases in sequence, producing a predicted job category, confidence score, extracted skills, perplexity score, and semantic similarity to category centroids.',
          ],
        },
      ],
    },
    {
      id: 'autosar-rag-chatbot',
      category: 'ml',
      title: 'AUTOSAR RAG Chatbot — Production RAG with Microservices',
      summary: 'Built a Retrieval-Augmented Generation system that ingests thousands of pages of AUTOSAR BSW specification PDFs and answers natural language questions with citation-backed responses. The backend uses FastAPI with a microservices architecture (Ingestion, Retrieval, Inference services), ChromaDB as the vector store, Ollama for local LLM inference and embeddings (nomic-embed-text + llama3.2), semantic chunking that preserves AUTOSAR section hierarchy and requirement IDs, cross-encoder re-ranking, anti-hallucination prompt guardrails, and a feedback loop for continuous improvement. Includes heartbeat monitoring, circuit breakers, and structured logging.',
      image: 'Projects/Autosar_rag_chatbot/single_slider.png',
      github: 'https://github.com/shray028/Autosar_rag_chatbot',
      tags: ['Python', 'FastAPI', 'ChromaDB', 'Ollama', 'RAG', 'Microservices'],
      results: [
        { value: 'RAG', label: 'Architecture' },
        { value: '<3s', label: 'Query Latency' },
        { value: '3', label: 'Microservices' },
      ],
      steps: [
        {
          title: 'Foundation & Infrastructure',
          description: 'Set up a FastAPI application scaffold with CORS, structured JSON logging, and environment configuration. Configured Ollama to serve both the embedding model (nomic-embed-text, 768-dim) and the LLM (llama3.2) locally. Initialised ChromaDB with persistent storage and cosine similarity indexing.',
          learnings: [
            'Running both the embedding model and LLM locally via Ollama eliminates API costs and data-privacy concerns — critical for proprietary AUTOSAR specifications that cannot be sent to external APIs.',
            'Separating embedding and LLM model configuration into environment variables (.env) allows swapping models (e.g., mistral instead of llama3.2) without code changes.',
            'A /health endpoint that checks Ollama model availability and ChromaDB connectivity provides the baseline for the heartbeat monitoring implemented in later phases.',
          ],
        },
        {
          title: 'Document Ingestion Pipeline',
          description: 'Built a PDF ingestion pipeline: PyMuPDF extracts text preserving section hierarchy, a semantic chunker splits by AUTOSAR headings with configurable chunk size (512 tokens) and overlap (50 tokens), nomic-embed-text generates 768-dim vectors, and metadata enrichment attaches source document, page numbers, module names, and requirement IDs (SWS tags) to each chunk before indexing into ChromaDB.',
          learnings: [
            'Semantic chunking by AUTOSAR section headings (e.g., "7.1.2 Com_Init", "[SWS_Com_00432]") preserves the logical structure of the specification — naive fixed-size chunking would split mid-requirement, producing incoherent retrieval results.',
            'Chunk overlap (50 tokens) ensures that information at chunk boundaries is not lost — a requirement that starts at the end of one chunk is fully captured in the next.',
            'Idempotent ingestion (re-ingesting the same document replaces old embeddings) prevents duplicate chunks from polluting search results when specifications are updated.',
          ],
        },
        {
          title: 'Retrieval & Reasoning Engine (RAG Core)',
          description: 'Implemented the full RAG query pipeline: query embedding → top-k semantic search (k=10) → cross-encoder re-ranking via the LLM → context assembly ordered by document position → prompt construction with AUTOSAR domain instructions, anti-hallucination guardrails, and citation markers → streamed LLM inference with confidence scoring.',
          learnings: [
            'Cross-encoder re-ranking using the LLM itself scores each retrieved chunk for query relevance, then selects the top 5 — this dramatically improves precision over raw embedding similarity alone, especially for technical queries where lexical overlap is misleading.',
            'Anti-hallucination guardrails in the system prompt instruct the LLM to say "I don\'t have enough context" rather than fabricate answers — essential for a technical reference system where incorrect specifications could cause safety-critical bugs.',
            'Ordering re-ranked chunks by their original document position (not relevance score) in the assembled context helps the LLM produce coherent answers that follow the specification\'s logical flow.',
          ],
        },
        {
          title: 'Microservices Architecture',
          description: 'Decomposed the monolith into three microservices: Ingestion Service (PDF upload, parsing, chunking, embedding), Retrieval Service (query processing, semantic search, re-ranking), and LLM Inference Service (Ollama interaction, prompt construction, response generation). Added inter-service REST communication, heartbeat monitoring (30s intervals), and circuit breaker patterns for Ollama calls.',
          learnings: [
            'Separating ingestion from retrieval allows scaling them independently — ingestion is CPU/IO-heavy and bursty (batch uploads), while retrieval is latency-sensitive and steady (user queries).',
            'The circuit breaker pattern on Ollama calls prevents cascading failures — if the LLM is slow or unresponsive, the system returns a graceful error instead of queuing requests until memory exhaustion.',
            'Heartbeat monitoring on each service enables proactive detection of degradation (e.g., embedding model unresponsive, ChromaDB disk full) before users notice query failures.',
          ],
        },
        {
          title: 'Feedback Loop & Quality',
          description: 'Implemented a user feedback mechanism to rate answer quality, integrated structured logging and observability for monitoring retrieval precision and latency, and added a test suite with pytest. The feedback loop enables future re-ranking optimisation based on real user signals.',
          learnings: [
            'Storing user feedback (thumbs up/down + optional correction) alongside the query, retrieved chunks, and generated answer creates a labelled dataset for future retrieval and ranking improvements — turning the system into a learning loop.',
            'Structured JSON logging with query latency, chunk count, confidence score, and model used per request provides the observability needed to diagnose quality issues in production.',
            'Pytest-based integration tests that ingest a sample PDF and verify end-to-end query-answer quality ensure that model or prompt changes don\'t silently degrade answer accuracy.',
          ],
        },
      ],
    },
    {
      id: 'drone-rescue-dp', category: 'ai',
      title: 'Autonomous Drone Rescue with Dynamic Programming',
      summary: 'Developed a value-iteration rescue planner for a 5×5 grid with two targets, a charging station, wind, danger zones, blocked cells, and finite battery. The study models the full rescue mission as a Markov decision process, then visualizes the policy, trajectory, and state-value heatmaps. A compact runnable planner is available in the linked repository.',
      image: 'Projects/Autonomous-Drone-Rescue/overview.png',
      imageAlt: 'Illustrated 5 by 5 drone rescue grid with two targets, a charging station, blocked and danger cells, battery status, a Bellman update, and a planned trajectory.',
      github: 'https://github.com/shray028/autonomous-drone-rescue',
      sourceNote: 'The linked repository is a smaller runnable demonstration of the full study\'s value-iteration planner.',
      tags: ['Python', 'Value Iteration', 'MDP', 'Path Planning', 'Matplotlib'],
      results: [{ value: '2,944', label: 'Modelled States' }, { value: '11', label: 'Value Iteration Sweeps' }, { value: '2', label: 'Rescue Targets' }],
      steps: [
        { title: 'Mission and State Design', description: 'Defined a 5×5 rescue environment with two targets, three danger zones, two blocked cells, one charger, 20% wind probability, and a 15-unit battery. A state tracks position, remaining battery, rescued targets, and whether the charger reward was claimed.', learnings: ['Battery and rescue-status flags make the policy mission-aware rather than merely finding the shortest geometric path.', 'Tracking charger use prevents the planner from farming its reward repeatedly.'] },
        { title: 'Transition and Reward Model', description: 'Modelled up, down, left, right, and hover actions, including wind-affected movement and penalties for unsafe or costly states. Rescue, charging, movement, danger, and battery depletion each contribute to the return.', learnings: ['Explicit transition probabilities make uncertain movement part of the plan instead of a surprise at execution time.', 'Reward design determines whether the agent prioritizes rescue, safety, or battery conservation.'] },
        { title: 'Value Iteration and Policy Extraction', description: 'Swept the state space using the Bellman optimality update with discount factor 0.95 and convergence threshold 0.001. The reported run covered 2,944 states and converged in 11 sweeps before extracting a rescue policy.', learnings: ['Dynamic programming reuses future state values across many possible routes.', 'Inspecting both the value function and the chosen actions helps catch reward-design mistakes.'] },
        { title: 'Visual Analysis and Scale Limits', description: 'Produced policy arrows, a simulated trajectory, convergence curves, and heatmaps for different battery and rescue states. Analysed why adding targets, chargers, and battery levels rapidly expands the state space.', learnings: ['The same physical cell can have a different optimal action at low battery or after a rescue.', 'Tabular value iteration is useful for a small known world; larger or partially observed missions need function approximation or other planning methods.'] },
      ],
    },
    {
      id: 'multi-armed-bandit', category: 'ai',
      title: 'Multi-Armed Bandit Exploration Lab',
      summary: 'Built reproducible simulations of the exploration–exploitation trade-off. A six-option synthetic allocation study compares early commitment, ε-greedy, and UCB1 over 1,000 decisions; a companion Gaussian-bandit implementation compares ε-greedy, UCB, and Thompson sampling across repeated runs.',
      image: 'Projects/Multi-Armed-Bandit/overview.png',
      imageAlt: 'Conceptual bandit diagram with six uncertain reward arms, an explore or exploit decision loop, and cumulative reward curves for epsilon-greedy, UCB, and Thompson sampling.',
      github: 'https://github.com/shray028/applied-ai-systems/tree/main/multi_armed_bandits',
      sourceNote: 'The linked repository contains a companion Gaussian-bandit experiment with Thompson sampling.',
      tags: ['Python', 'Reinforcement Learning', 'ε-Greedy', 'UCB', 'Thompson Sampling'],
      results: [{ value: '1,000', label: 'Simulated Decisions' }, { value: '3', label: 'Policies Compared' }, { value: '503.5', label: 'ε-Greedy Utility in Study' }],
      steps: [
        { title: 'Synthetic Decision Environment', description: 'Created six options with hidden success probabilities and a repeatable stream of 1,000 simulated cases. The study scores each outcome with a severity-adjusted utility, so policies can be compared on the same sequence.', learnings: ['A controlled simulation exposes the cost of decisions made with incomplete information.', 'Fixed seeds and the same case stream make policy comparisons easier to interpret.'] },
        { title: 'Exploration Policies', description: 'Compared an early-commitment baseline, ε-greedy with 10% exploration, and UCB1. The companion code extends the investigation to ten Gaussian arms and adds Thompson sampling.', learnings: ['Committing after a small trial can lock onto a suboptimal option.', 'UCB uses an uncertainty bonus, while Thompson sampling draws from a posterior to choose what to try next.'] },
        { title: 'Reward and Convergence Analysis', description: 'Tracked cumulative utility, the preferred option in 200-decision windows, a rolling best-option selection rate, and reward stability. In the reported synthetic run, ε-greedy reached 503.5 utility, ahead of early commitment at 466.6 and UCB1 at 450.0.', learnings: ['The highest single-run reward is an observation about this simulation, not a universal ranking of algorithms.', 'Selection history explains why a policy earned its reward more clearly than the final total alone.'] },
        { title: 'Reusable Experiment Harness', description: 'The linked Python module runs hundreds of seeded Gaussian-bandit trials, updates action-value estimates incrementally, and plots mean cumulative reward for ε-greedy, UCB, and Thompson sampling.', learnings: ['Repeated runs help smooth out lucky or unlucky reward draws.', 'Incremental value updates avoid storing every previous observation.'] },
      ],
    },
    {
      id: 'robust-lunarlander-rl', category: 'ai',
      title: 'Robust LunarLander RL under Action Failures',
      summary: 'Studied how DQN and Double DQN behave when LunarLander-v3 thruster commands can fail. A modified environment introduces 15% no-thrust misfires, a fuel cost, and a safe-landing bonus; four training setups compare reward, landing rate, Q-values, and thruster use.',
      image: 'Projects/Robust-LunarLander/overview.png',
      imageAlt: 'Illustrated LunarLander descending toward a pad, a thruster command becoming no thrust, and side-by-side DQN and Double DQN network diagrams.',
      github: 'https://github.com/shray028/applied-ai-systems/tree/main/robust_lunarlander',
      sourceNote: 'The linked repository is a compact training demo of action failures and DQN variants.',
      tags: ['Python', 'DQN', 'Double DQN', 'Gymnasium', 'Robustness'],
      results: [{ value: '15%', label: 'Thruster Misfire Rate' }, { value: '4', label: 'Training Setups' }, { value: '0.68', label: 'DDQN Landing Rate Under Failure' }],
      steps: [
        { title: 'Failure-Aware Environment', description: 'Wrapped LunarLander-v3 so 15% of selected thruster actions become no thrust. The full study also charges a 0.3 fuel penalty for an attempted thruster action and grants a 50-point bonus only when explicit safe-landing conditions hold.', learnings: ['The action selected by an agent can differ from the action the environment executes.', 'Reward shaping and failure injection must be documented together to interpret the results.'] },
        { title: 'DQN and Double DQN Training', description: 'Trained DQN and Double DQN against both original and modified environments using replay memory, a target network, ε-greedy exploration, and neural action-value estimates.', learnings: ['DQN uses a target network to stabilize temporal-difference updates.', 'Double DQN separates next-action selection from target-value evaluation to reduce max-operator bias.'] },
        { title: 'Robustness Evaluation', description: 'Compared rolling reward, safe-landing rate, predicted Q-values, and attempted versus executed thruster activations. In the reported single-seed run, Double DQN reached about 0.68 landing rate under failure versus about 0.58 for DQN.', learnings: ['Landing rate gives a more task-specific signal than reward alone.', 'Under misfires, attempted and executed thruster counts reveal whether the failure wrapper is behaving as designed.'] },
        { title: 'Interpretation and Limitations', description: 'The modified setup changed misfires, fuel cost, and landing bonus together; a single run cannot isolate each effect. The study identifies multi-seed evaluation and one-factor ablations as the next steps.', learnings: ['Lower predicted Q-values do not by themselves prove less estimation bias without true values.', 'Ablations and repeated seeds are needed before claiming a robust algorithmic advantage.'] },
      ],
    },
    {
      id: 'transformer-news-summarization', category: 'ai',
      title: 'Transformer News Summarization System',
      summary: 'Built an abstractive news-summarization evaluation pipeline using pretrained T5, BART, and PEGASUS encoder–decoder models. On the same 1,000 held-out DailyMail articles, the system compares generated summaries with ROUGE, BLEU, and qualitative review; BART-large-CNN led the reported ROUGE-L comparison.',
      image: 'Projects/Transformer-News-Summarization/overview.png',
      imageAlt: 'Long news article passing through tokenization and Transformer encoder-decoder blocks into a short summary, with T5, BART, and PEGASUS comparison cards.',
      github: 'https://github.com/shray028/transformer-news-summarization',
      sourceNote: 'The linked repository is a lightweight inference CLI; the larger study used the DailyMail test set and additional evaluation code.',
      tags: ['Python', 'Transformers', 'T5', 'BART', 'PEGASUS', 'NLP'],
      results: [{ value: '1,000', label: 'Held-Out Articles' }, { value: '3', label: 'Pretrained Models' }, { value: '30.556', label: 'BART ROUGE-L F1' }],
      steps: [
        { title: 'Dataset and Text Preparation', description: 'Loaded a fixed sample of 1,000 held-out DailyMail test articles and their human-written highlights. Cleaned text, tokenized inputs for each checkpoint, and kept the same sample across all model comparisons.', learnings: ['A shared test set is essential for a fair comparison.', 'Long articles need truncation or chunking; this study truncated inputs to fit model context limits.'] },
        { title: 'Resource-Aware Inference', description: 'Generated summaries sequentially with pretrained T5-small, BART-large-CNN, and PEGASUS-CNN/DailyMail. Loaded one model at a time, used deterministic beam search, and kept PEGASUS in FP32 after FP16 produced empty summaries in the study runtime.', learnings: ['Model precision settings can affect output validity, not only speed.', 'Sequential loading makes a multi-model experiment possible on limited memory.'] },
        { title: 'Quantitative and Qualitative Evaluation', description: 'Measured ROUGE-1, ROUGE-2, ROUGE-L, BLEU, and conditional reference perplexity, then inspected sample summaries for omissions and unsupported wording. BART scored 30.556 ROUGE-L F1 and 20.640 ROUGE-2 F1 on the reported set.', learnings: ['ROUGE and BLEU measure overlap with a reference, not factual accuracy.', 'Perplexity is supplementary here because the models use different tokenizers.'] },
        { title: 'Reading-Length Analysis and Limits', description: 'Compared article and summary lengths as a reading-time proxy: the reported averages were 682.5 and 51.9 words, respectively. Documented model-context truncation and the need for human review before relying on generated summaries.', learnings: ['A shorter summary saves estimated reading time but can omit important details.', 'The reported 92.4% reduction is a length estimate, not a measured user-study outcome.'] },
      ],
    },
  ];

  /* ----------------------------------------------------------
     HELPERS
     ---------------------------------------------------------- */
  const $ = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ICONS = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>',
  };

  const CATEGORIES = {
    ml: { label: 'ML Engineering', eyebrow: 'End-to-end ML project' },
    ai: { label: 'AI / Deep Learning', eyebrow: 'AI / deep learning project' },
  };

  function slugify(text) {
    return text.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  // Render `inline code` spans used in project write-ups.
  function richText(text) {
    return text.replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function plural(n, word) {
    return n === 1 ? word : word + 's';
  }

  function labsOf(topic) {
    return topic.interactive ? [topic.interactive].concat(topic.extras || []) : [];
  }

  // Paths containing a slash (e.g. 'Rag_illustration/index.html') are used as-is.
  function labUrl(subject, lab) {
    return lab.file.includes('/') ? lab.file : subject.folder + '/interactive/' + lab.file;
  }

  function stripHash(url) {
    return url.split('#')[0];
  }

  SUBJECTS.forEach((subject) => {
    subject.conceptGroups.forEach((group) => {
      group.topics.forEach((topic) => { topic.slug = slugify(topic.title); });
    });
  });

  function countSubjectStats(subject) {
    let totalTopics = 0;
    let withInteractive = 0;
    const pages = new Set();
    subject.conceptGroups.forEach((g) => {
      g.topics.forEach((t) => {
        totalTopics++;
        if (t.interactive) withInteractive++;
        labsOf(t).forEach((lab) => pages.add(labUrl(subject, lab)));
      });
    });
    return { totalTopics, withInteractive, labs: pages.size, files: new Set([...pages].map(stripHash)).size };
  }

  function typesetMathJax(container) {
    const run = () => {
      if (window.MathJax && window.MathJax.typesetPromise) window.MathJax.typesetPromise([container]).catch(() => { });
    };
    if (window.MathJax && window.MathJax.typesetPromise) run();
    else {
      const mjScript = $('MathJax-script');
      if (mjScript) mjScript.addEventListener('load', () => setTimeout(run, 0), { once: true });
    }
  }

  // Reveal-on-scroll for dynamically rendered content.
  const revealObserver = ('IntersectionObserver' in window && !reduceMotion)
    ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' })
    : null;

  function reveal(root) {
    root.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
      if (revealObserver) revealObserver.observe(el);
      else el.classList.add('visible');
    });
  }

  /* ----------------------------------------------------------
     THEME
     ---------------------------------------------------------- */
  const themeToggle = $('theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function currentTheme() {
    const set = document.documentElement.getAttribute('data-theme');
    if (set) return set;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function syncThemeMeta() {
    themeMeta.setAttribute('content', currentTheme() === 'light' ? '#f6f7fb' : '#07080d');
  }

  themeToggle.addEventListener('click', () => {
    const next = currentTheme() === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('sv-theme', next); } catch (e) { }
    syncThemeMeta();
  });
  syncThemeMeta();

  /* ----------------------------------------------------------
     DOM REFERENCES
     ---------------------------------------------------------- */
  const navLinks = document.querySelectorAll('.main-nav a[data-section]');
  const subjectsSection = $('subjects-section');
  const projectsSection = $('projects-section');
  const careerSection = $('career-section');

  const subjectsList = $('subjects-list');
  const subjectGrid = $('subject-cards-grid');
  const topicsView = $('topics-view');
  const topicsHeader = $('topics-header');
  const conceptContainer = $('concept-groups-container');
  const groupNav = $('group-nav');
  const topicSearch = $('topic-search');
  const topicsEmpty = $('topics-empty');

  const iframeOverlay = $('iframe-overlay');
  const iframeEl = $('interactive-frame');
  const iframeTitle = $('iframe-title');
  const iframeLoading = $('iframe-loading');
  const labTabs = $('lab-tabs');

  const theoryOverlay = $('theory-overlay');
  const theoryTitle = $('theory-overlay-title');
  const theoryContent = $('theory-content');

  const projectTilesContainer = $('project-tiles');
  const projectDetailOverlay = $('project-detail-overlay');
  const projectDetailTitle = $('project-detail-title');
  const projectDetailGithub = $('project-detail-github');
  const projectDetailScroll = $('project-detail-scroll');

  /* ----------------------------------------------------------
     STATE
     ---------------------------------------------------------- */
  let currentSection = null;
  let currentSubject = null;
  let currentLabUrl = null;
  let currentProjectId = null;
  let topicFilter = 'all';
  let projectFilter = 'all';
  let iframeResetTimer = null;

  /* ----------------------------------------------------------
     OVERLAYS (shared open/close, scroll lock, focus return)
     ---------------------------------------------------------- */
  const overlays = [iframeOverlay, theoryOverlay, projectDetailOverlay];
  let lastFocus = null;

  function openOverlay(el) {
    if (!el.classList.contains('open')) {
      if (!overlays.some((o) => o.classList.contains('open'))) lastFocus = document.activeElement;
      overlays.forEach((o) => { if (o !== el) closeOverlay(o, true); });
      el.hidden = false;
      // Force a reflow so the opening transition runs.
      void el.offsetWidth;
      el.classList.add('open');
      document.body.classList.add('overlay-open');
      const back = el.querySelector('.overlay-toolbar button');
      if (back) back.focus({ preventScroll: true });
    }
  }

  function closeOverlay(el, keepLock) {
    if (!el.classList.contains('open')) return;
    el.classList.remove('open');
    const done = () => { if (!el.classList.contains('open')) el.hidden = true; };
    if (reduceMotion) done(); else setTimeout(done, 260);
    if (!keepLock && !overlays.some((o) => o.classList.contains('open'))) {
      document.body.classList.remove('overlay-open');
      if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
      lastFocus = null;
    }
    if (el === iframeOverlay) {
      clearTimeout(iframeResetTimer);
      iframeResetTimer = setTimeout(() => {
        if (!iframeOverlay.classList.contains('open')) { iframeEl.src = 'about:blank'; currentLabUrl = null; }
      }, 300);
    }
  }

  function closeAllOverlays() {
    overlays.forEach((o) => closeOverlay(o));
  }

  // Trap focus inside an open dialog.
  document.addEventListener('keydown', (e) => {
    const open = overlays.find((o) => o.classList.contains('open'));
    if (!open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeCurrentOverlay();
      return;
    }
    if (e.key !== 'Tab') return;
    const focusables = [...open.querySelectorAll('a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])')]
      .filter((n) => n.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  // Back buttons / Escape go "up" one level in the route.
  function closeCurrentOverlay() {
    const parts = parseHash();
    if (parts[0] === 'subjects' && parts[1]) go('subjects/' + parts[1]);
    else if (parts[0] === 'projects') go('projects');
    else closeAllOverlays();
  }

  $('iframe-back').addEventListener('click', closeCurrentOverlay);
  $('theory-back').addEventListener('click', closeCurrentOverlay);
  $('project-detail-back').addEventListener('click', closeCurrentOverlay);

  /* ----------------------------------------------------------
     SECTIONS
     ---------------------------------------------------------- */
  function showSection(sectionId) {
    if (currentSection === sectionId) return;
    currentSection = sectionId;
    navLinks.forEach((link) => {
      const active = link.dataset.section === sectionId;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
    subjectsSection.classList.toggle('active', sectionId === 'subjects');
    projectsSection.classList.toggle('active', sectionId === 'projects');
    careerSection.classList.toggle('active', sectionId === 'career');
    document.body.classList.toggle('in-career', sectionId === 'career');
  }

  function updateStats() {
    let totalTopics = 0;
    let totalLabs = 0;
    SUBJECTS.forEach((subject) => {
      const stats = countSubjectStats(subject);
      totalTopics += stats.totalTopics;
      totalLabs += stats.files;
    });
    $('stat-topics').textContent = totalTopics;
    $('stat-interactive').textContent = totalLabs;
    $('stat-subjects').textContent = SUBJECTS.length;
    $('stat-projects').textContent = PROJECTS.length;
  }

  /* ----------------------------------------------------------
     SUBJECT CARDS
     ---------------------------------------------------------- */
  function renderSubjectsList() {
    subjectGrid.innerHTML = '';
    SUBJECTS.forEach((subject) => {
      const stats = countSubjectStats(subject);
      const pct = stats.totalTopics ? Math.round((stats.withInteractive / stats.totalTopics) * 100) : 0;
      const card = document.createElement('a');
      card.className = 'subject-card reveal accent-' + subject.accent;
      card.href = '#subjects/' + subject.id;
      card.innerHTML = `
        <div class="sc-top">
          <span class="sc-emoji" aria-hidden="true">${subject.emoji}</span>
          <span class="sc-code">${subject.code}</span>
        </div>
        <h3>${subject.title}</h3>
        <p>${subject.description}</p>
        <div class="sc-groups">${subject.conceptGroups.map((g) => '<span>' + g.title + '</span>').join('')}</div>
        <div class="sc-stats">
          <span><strong>${stats.totalTopics}</strong> ${plural(stats.totalTopics, 'topic')}</span>
          <span><strong>${stats.files}</strong> ${plural(stats.files, 'lab')}</span>
          <span><strong>${subject.conceptGroups.length}</strong> ${plural(subject.conceptGroups.length, 'group')}</span>
        </div>
        <div class="sc-progress" aria-label="${pct}% of topics have an interactive lab"><span style="width:${pct}%"></span></div>
        <span class="sc-cta">Open subject ${ICONS.arrow}</span>
      `;
      subjectGrid.appendChild(card);
    });
    reveal(subjectGrid);
  }

  /* ----------------------------------------------------------
     SUBJECT DRILL-DOWN
     ---------------------------------------------------------- */
  function openSubject(subject) {
    const changed = currentSubject !== subject;
    subjectsList.classList.add('hidden');
    topicsView.classList.remove('hidden');
    document.body.classList.add('in-subject');
    if (!changed) return;

    currentSubject = subject;
    topicsView.className = 'topics-view accent-' + subject.accent;
    $('topics-eyebrow').textContent = subject.code;
    $('topics-title').textContent = subject.title;
    $('topics-description').textContent = subject.description;

    const stats = countSubjectStats(subject);
    const pct = stats.totalTopics ? Math.round((stats.withInteractive / stats.totalTopics) * 100) : 0;
    $('progress-label').innerHTML = '<strong>' + stats.withInteractive + '</strong> of ' + stats.totalTopics +
      ' topics have interactive labs · <strong>' + stats.files + '</strong> ' + plural(stats.files, 'lab') +
      ' with <strong>' + stats.labs + '</strong> sections';
    $('progress-fill').style.width = pct + '%';

    topicSearch.value = '';
    renderConceptGroups(subject);
    setTopicFilter('all');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function closeSubject() {
    topicsView.classList.add('hidden');
    subjectsList.classList.remove('hidden');
    document.body.classList.remove('in-subject');
    if (currentSubject) {
      currentSubject = null;
      conceptContainer.innerHTML = '';
      groupNav.innerHTML = '';
    }
  }

  function tagHtml(t) {
    return t === 'Must-know'
      ? '<span class="tag tag-imp" title="Frequently asked / essential">★ Must-know</span>'
      : '<span class="tag">' + t + '</span>';
  }

  function createTopicCard(subject, topic) {
    const labs = labsOf(topic);
    const hasInteractive = labs.length > 0;
    const href = '#subjects/' + subject.id + '/' + topic.slug;
    const card = document.createElement('article');
    card.className = 'topic-card reveal' + (hasInteractive ? '' : ' theory-only');
    card.dataset.kind = hasInteractive ? 'interactive' : 'theory';
    card.dataset.search = (topic.title + ' ' + topic.notes + ' ' + topic.tags.join(' ') + ' ' +
      labs.map((l) => l.label).join(' ')).toLowerCase();

    const tags = topic.tags.filter((t) => t !== 'Theory' && t !== 'Interactive');
    const statusTag = hasInteractive
      ? '<span class="tag tag-live">' + ICONS.play + 'Interactive</span>'
      : '<span class="tag tag-theory">' + ICONS.book + 'Theory</span>';

    const formulasHtml = topic.formulas.length
      ? '<div class="topic-formulas">' + topic.formulas.map((f) => '<span class="formula">' + f + '</span>').join('') + '</div>'
      : '';

    const extrasHtml = labs.length > 1
      ? '<div class="lab-chips"><span class="lab-chips-label">Also explore</span>' +
        labs.slice(1).map((lab, i) => '<a class="lab-chip" href="' + href + '/' + (i + 1) + '">' + lab.label + '</a>').join('') +
        '</div>'
      : '';

    const actionHtml = hasInteractive
      ? '<a class="card-action" href="' + href + '">' + ICONS.play + '<span>Launch: ' + labs[0].label + '</span></a>'
      : '<a class="card-action" href="' + href + '">' + ICONS.book + '<span>Read notes</span></a>';

    card.innerHTML =
      '<div class="tag-row">' + statusTag + tags.map(tagHtml).join('') + '</div>' +
      '<h4>' + topic.title + '</h4>' +
      '<p class="topic-notes">' + topic.notes + '</p>' +
      formulasHtml +
      '<div class="card-footer">' + actionHtml + extrasHtml + '</div>';

    // Clicking anywhere on the card (outside links) opens the primary lab / notes.
    card.addEventListener('click', (e) => {
      if (e.target.closest('a') || window.getSelection().toString()) return;
      location.hash = href;
    });
    return card;
  }

  function renderConceptGroups(subject) {
    conceptContainer.innerHTML = '';
    groupNav.innerHTML = '';

    subject.conceptGroups.forEach((group) => {
      const section = document.createElement('section');
      section.className = 'concept-group';
      section.id = 'group-' + group.id;
      section.innerHTML =
        '<header class="concept-group-header reveal">' +
        '<div class="cg-icon" aria-hidden="true">' + group.icon + '</div>' +
        '<div class="cg-info"><h3>' + group.title + '</h3>' +
        '<span class="cg-count">' + group.topics.length + ' topic' + (group.topics.length > 1 ? 's' : '') + '</span></div>' +
        '</header>';
      const grid = document.createElement('div');
      grid.className = 'topic-grid';
      group.topics.forEach((topic) => grid.appendChild(createTopicCard(subject, topic)));
      section.appendChild(grid);
      conceptContainer.appendChild(section);

      if (subject.conceptGroups.length > 1) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'group-chip';
        chip.textContent = group.title;
        chip.addEventListener('click', () => {
          section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        });
        groupNav.appendChild(chip);
      }
    });
    groupNav.hidden = subject.conceptGroups.length < 2;
    $('topics-toolbar').hidden = countSubjectStats(subject).totalTopics < 4;

    reveal(conceptContainer);
    typesetMathJax(conceptContainer);
  }

  function setTopicFilter(filter) {
    topicFilter = filter;
    document.querySelectorAll('#topic-filter-bar .filter-btn').forEach((b) => {
      const active = b.dataset.filter === filter;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active);
    });
    applyTopicFilter();
  }

  function applyTopicFilter() {
    const q = topicSearch.value.trim().toLowerCase();
    let visibleTotal = 0;
    conceptContainer.querySelectorAll('.concept-group').forEach((section) => {
      let visible = 0;
      section.querySelectorAll('.topic-card').forEach((card) => {
        const show = (topicFilter === 'all' || card.dataset.kind === topicFilter) && (!q || card.dataset.search.includes(q));
        card.hidden = !show;
        if (show) { visible++; card.classList.add('visible'); }
      });
      section.hidden = visible === 0;
      visibleTotal += visible;
    });
    topicsEmpty.classList.toggle('hidden', visibleTotal > 0);
  }

  topicSearch.addEventListener('input', applyTopicFilter);
  document.querySelectorAll('#topic-filter-bar .filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => setTopicFilter(btn.dataset.filter));
  });

  function findTopic(subject, slug) {
    for (const group of subject.conceptGroups) {
      const topic = group.topics.find((t) => t.slug === slug);
      if (topic) return topic;
    }
    return null;
  }

  /* ----------------------------------------------------------
     LAB OVERLAY (interactive topics)
     ---------------------------------------------------------- */
  function openLab(subject, topic, labIndex) {
    const labs = labsOf(topic);
    const idx = Math.min(Math.max(labIndex || 0, 0), labs.length - 1);
    const lab = labs[idx];
    const url = labUrl(subject, lab);
    const base = '#subjects/' + subject.id + '/' + topic.slug;

    iframeTitle.textContent = topic.title;
    labTabs.innerHTML = labs.length > 1
      ? labs.map((l, i) => '<a role="tab" class="lab-tab' + (i === idx ? ' active' : '') + '" aria-selected="' + (i === idx) +
        '" href="' + base + (i ? '/' + i : '') + '">' + l.label + '</a>').join('')
      : '';
    labTabs.hidden = labs.length < 2;
    labTabs.parentElement.classList.toggle('has-tabs', labs.length > 1);

    clearTimeout(iframeResetTimer);
    if (url !== currentLabUrl) {
      const sameDoc = currentLabUrl && stripHash(currentLabUrl) === stripHash(url);
      currentLabUrl = url;
      if (sameDoc) {
        // Same page, different section: the lab listens for hash changes, so no reload/spinner.
        iframeEl.src = url;
      } else {
        iframeLoading.classList.remove('hidden');
        iframeEl.onload = () => iframeLoading.classList.add('hidden');
        iframeEl.src = url;
      }
    }
    openOverlay(iframeOverlay);
  }

  $('iframe-open-new').addEventListener('click', () => {
    if (currentLabUrl) window.open(currentLabUrl, '_blank', 'noopener');
  });

  /* ----------------------------------------------------------
     THEORY OVERLAY (theory-only topics)
     ---------------------------------------------------------- */
  function openTheory(subject, topic) {
    theoryTitle.textContent = topic.title;
    let html = '<article class="theory-card accent-' + subject.accent + '">';
    html += '<span class="section-eyebrow">' + subject.code + '</span>';
    html += '<h2>' + topic.title + '</h2>';
    html += '<div class="tag-row">' + topic.tags.map(tagHtml).join('') + '</div>';
    html += '<p class="theory-notes">' + topic.notes + '</p>';
    if (topic.formulas.length) {
      html += '<h4>Key formulas</h4><div class="topic-formulas">';
      topic.formulas.forEach((f) => { html += '<span class="formula">' + f + '</span>'; });
      html += '</div>';
    }
    html += '<div class="theory-notice">' + ICONS.info + '<span>An interactive visual for this topic is planned for a future update.</span></div>';
    html += '</article>';

    theoryContent.innerHTML = html;
    openOverlay(theoryOverlay);
    typesetMathJax(theoryContent);
  }

  /* ----------------------------------------------------------
     PROJECT CARDS
     ---------------------------------------------------------- */
  const PROJECT_ORDER = [
    'llm-continued-pretraining',
    'financial-document-search',
    'airline-dataops-pipeline',
    'autosar-rag-chatbot', 'nlp-resume-classification', 'breast-cancer', 'bike-sharing',
    'stock-price-forecasting', 'cnn-image-classification', 'linear-vs-mlp',
    'drone-rescue-dp', 'multi-armed-bandit', 'robust-lunarlander-rl', 'transformer-news-summarization',
  ];
  const ORDERED_PROJECTS = PROJECT_ORDER
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter(Boolean)
    .concat(PROJECTS.filter((p) => !PROJECT_ORDER.includes(p.id)));

  function projectMediaHtml(project, detail) {
    if (project.image) {
      const alt = project.imageAlt || project.title + (detail ? ' — pipeline overview' : '');
      return '<img src="' + project.image + '" alt="' + alt + '" loading="lazy" decoding="async">';
    }
    return '<div class="project-art project-art--' + project.art + '"><span class="project-art-kicker">' +
      project.artKicker + '</span><strong>' + project.artTitle + '</strong><span class="project-art-mark" aria-hidden="true"></span></div>';
  }

  function renderProjectTiles() {
    projectTilesContainer.innerHTML = '';
    ORDERED_PROJECTS
      .filter((p) => projectFilter === 'all' || p.category === projectFilter)
      .forEach((project) => {
        const href = '#projects/' + project.id;
        const maxTags = 4;
        const extraTags = project.tags.length - maxTags;
        const tagsHtml = project.tags.slice(0, maxTags).map((t) => '<span class="ptag">' + t + '</span>').join('') +
          (extraTags > 0 ? '<span class="ptag ptag-more">+' + extraTags + '</span>' : '');
        const resultsHtml = (project.results || []).slice(0, 3)
          .map((r) => '<div><strong>' + r.value + '</strong><span>' + r.label + '</span></div>').join('');

        const card = document.createElement('article');
        card.className = 'project-card reveal cat-' + project.category;
        card.innerHTML = `
          <a class="project-media" href="${href}" tabindex="-1" aria-hidden="true">
            ${projectMediaHtml(project, false)}
            <span class="project-cat">${CATEGORIES[project.category].label}</span>
          </a>
          <div class="project-body">
            <h3><a href="${href}">${project.title}</a></h3>
            <p class="project-summary">${project.summary}</p>
            ${resultsHtml ? '<div class="project-results">' + resultsHtml + '</div>' : ''}
            <div class="project-tags">${tagsHtml}</div>
            <div class="project-ctas">
              <a class="btn btn-primary btn-sm" href="${href}">Case study ${ICONS.arrow}</a>
              ${project.github ? '<a class="btn btn-ghost btn-sm" href="' + project.github + '" target="_blank" rel="noopener">' + ICONS.github + 'Source</a>' : ''}
            </div>
          </div>
        `;
        projectTilesContainer.appendChild(card);
      });
    reveal(projectTilesContainer);
  }

  function setProjectFilter(filter) {
    projectFilter = filter;
    document.querySelectorAll('#project-filter-bar .filter-btn').forEach((b) => {
      const active = b.dataset.filter === filter;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active);
    });
    renderProjectTiles();
  }

  document.querySelectorAll('#project-filter-bar .filter-btn').forEach((btn) => {
    const f = btn.dataset.filter;
    btn.querySelector('.count').textContent = f === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length;
    btn.addEventListener('click', () => setProjectFilter(f));
  });

  /* ----------------------------------------------------------
     PROJECT DETAIL OVERLAY
     ---------------------------------------------------------- */
  function openProjectDetail(project) {
    if (currentProjectId !== project.id) {
      currentProjectId = project.id;
      projectDetailTitle.textContent = project.title;
      projectDetailGithub.href = project.github || '#';
      projectDetailGithub.hidden = !project.github;

      const i = ORDERED_PROJECTS.indexOf(project);
      const prev = ORDERED_PROJECTS[(i - 1 + ORDERED_PROJECTS.length) % ORDERED_PROJECTS.length];
      const next = ORDERED_PROJECTS[(i + 1) % ORDERED_PROJECTS.length];

      let html = '<div class="detail-wrap">';
      html += '<header class="detail-hero">';
      html += '<span class="section-eyebrow">' + CATEGORIES[project.category].eyebrow + '</span>';
      html += '<h1>' + project.title + '</h1>';
      html += '<p>' + project.summary + '</p>';
      html += '<div class="project-tags">' + project.tags.map((t) => '<span class="ptag">' + t + '</span>').join('') + '</div>';
      if (project.sourceNote) html += '<p class="detail-source-note">' + project.sourceNote + '</p>';
      html += '</header>';

      html += '<div class="detail-image">' + projectMediaHtml(project, true) + '</div>';

      if (project.results && project.results.length) {
        html += '<div class="results-banner">';
        project.results.forEach((r) => {
          html += '<div class="result-stat"><div class="rs-value">' + r.value + '</div><div class="rs-label">' + r.label + '</div></div>';
        });
        html += '</div>';
      }

      html += '<section class="pipeline-section"><h2>Pipeline steps &amp; learnings</h2><ol class="timeline">';
      project.steps.forEach((step, n) => {
        html += '<li class="step-card">';
        html += '<span class="step-number">' + String(n + 1).padStart(2, '0') + '</span>';
        html += '<div class="step-content"><h3>' + step.title + '</h3>';
        html += '<p class="step-description">' + richText(step.description) + '</p>';
        html += '<div class="step-learnings"><h4>Key learnings</h4><ul>';
        step.learnings.forEach((l) => { html += '<li>' + ICONS.check + '<span>' + richText(l) + '</span></li>'; });
        html += '</ul></div></div></li>';
      });
      html += '</ol></section>';

      if (project.github) {
        html += '<div class="detail-github"><a class="btn btn-primary" href="' + project.github + '" target="_blank" rel="noopener">' +
          ICONS.github + 'View source on GitHub</a></div>';
      }

      html += '<nav class="detail-pager" aria-label="More projects">';
      html += '<a href="#projects/' + prev.id + '"><span>← Previous</span><strong>' + prev.title + '</strong></a>';
      html += '<a href="#projects/' + next.id + '" class="next"><span>Next →</span><strong>' + next.title + '</strong></a>';
      html += '</nav></div>';

      projectDetailScroll.innerHTML = html;
      projectDetailScroll.scrollTop = 0;
    }
    openOverlay(projectDetailOverlay);
  }

  /* ----------------------------------------------------------
     HASH ROUTING
     #projects | #projects/<id>
     #subjects | #subjects/<subject> | #subjects/<subject>/<topic>[/<labIndex>]
     ---------------------------------------------------------- */
  function parseHash() {
    return decodeURIComponent(location.hash.replace(/^#/, '')).split('/').filter(Boolean);
  }

  function go(path) {
    if (location.hash.replace(/^#/, '') === path) handleRoute();
    else location.hash = path;
  }

  function handleRoute() {
    const parts = parseHash();

    if (parts[0] === 'subjects') {
      showSection('subjects');
      const subject = parts[1] && SUBJECTS.find((s) => s.id === parts[1]);
      if (!subject) {
        closeAllOverlays();
        closeSubject();
        return;
      }
      openSubject(subject);
      const topic = parts[2] && findTopic(subject, parts[2]);
      if (!topic) { closeAllOverlays(); return; }
      if (topic.interactive) openLab(subject, topic, parseInt(parts[3], 10) || 0);
      else openTheory(subject, topic);
      return;
    }

    if (parts[0] === 'career') {
      showSection('career');
      closeSubject();
      closeAllOverlays();
      return;
    }

    if (parts[0] === 'contact') {
      closeAllOverlays();
      return;
    }

    showSection('projects');
    closeSubject();
    const project = parts[1] && PROJECTS.find((p) => p.id === parts[1]);
    if (project) openProjectDetail(project);
    else { closeAllOverlays(); currentProjectId = null; }
  }

  window.addEventListener('hashchange', handleRoute);

  // Smooth-scroll helpers for in-page CTAs (hero, contact).
  document.querySelectorAll('[data-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = $(link.dataset.scroll);
      if (target === projectsSection && currentSection !== 'projects') go('projects');
      requestAnimationFrame(() => target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }));
    });
  });

  // Career page: in-page jump links, and links out to other sections start at the top.
  careerSection.querySelectorAll('[data-jump]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      $(link.dataset.jump).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });
  careerSection.querySelectorAll('a[href^="#"]:not([data-jump])').forEach((link) => {
    link.addEventListener('click', () => setTimeout(() => window.scrollTo({ top: 0, behavior: 'auto' }), 0));
  });

  // Top-level nav: switching section scrolls back to the section start.
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (currentSection !== link.dataset.section) setTimeout(() => window.scrollTo({ top: 0, behavior: 'auto' }), 0);
    });
  });

  // Hide résumé links when no résumé has been published alongside the site.
  function checkResume() {
    const links = document.querySelectorAll('[data-resume]');
    if (!links.length || location.protocol === 'file:') { links.forEach((l) => l.remove()); return; }
    fetch('resume.pdf', { method: 'HEAD' })
      .then((r) => { if (!r.ok) links.forEach((l) => l.remove()); })
      .catch(() => links.forEach((l) => l.remove()));
  }

  // Topbar gains a border/shadow once the page scrolls.
  const topbar = $('topbar');
  const onScroll = () => topbar.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ----------------------------------------------------------
     INIT
     ---------------------------------------------------------- */
  $('footer-year').textContent = new Date().getFullYear();
  renderSubjectsList();
  renderProjectTiles();
  updateStats();
  handleRoute();
  onScroll();
  checkResume();
  reveal(document);
})();
