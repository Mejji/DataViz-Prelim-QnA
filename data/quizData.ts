
import type { QuizData } from '../types';

export const quizContentExam: QuizData = {
"quiz": [
{
"section": "Section A: Fundamentals of Data Science & EDA",
"questions": [
{
"id": 1,
"question": "What are the four main stages of the Data Science Process?",
"options": ["Collect, Process, Model, Visualize", "Acquire, Prepare, Analyze, Act", "Gather, Interpret, Validate, Deploy", "Mine, Clean, Visualize, Predict"],
"answer": "Acquire, Prepare, Analyze, Act",
"explanation": "These four stages represent the standard workflow in data science — from collection to action."
},
{
"id": 2,
"question": "Which step in the Data Science Process involves assessing data quality and cleaning errors?",
"options": ["Acquire", "Prepare", "Analyze", "Act"],
"answer": "Prepare",
"explanation": "Preparation ensures the data is cleaned, structured, and reliable for analysis."
},
{
"id": 3,
"question": "What is the main goal of Exploratory Data Analysis (EDA)?",
"options": ["To test hypotheses only", "To visualize and uncover data patterns", "To prove statistical theories", "To create final reports"],
"answer": "To visualize and uncover data patterns",
"explanation": "EDA focuses on identifying relationships, patterns, and outliers before formal modeling."
},
{
"id": 4,
"question": "Which data cleaning technique replaces extreme outliers with capped threshold values?",
"options": ["Normalization", "Winsorization", "Standardization", "Encoding"],
"answer": "Winsorization",
"explanation": "Winsorization limits extreme values within percentile ranges to reduce skew."
},
{
"id": 5,
"question": "Which feature scaling technique rescales values to a fixed range, usually [0,1]?",
"options": ["Normalization", "Standardization", "Imputation", "Winsorization"],
"answer": "Normalization",
"explanation": "Normalization compresses data into a fixed range for distance-based models."
},
{
"id": 6,
"question": "Which method handles missing values using values from similar records?",
"options": ["Forward Fill", "K-Nearest Neighbors Imputation", "Zero Replacement", "Dropping Rows"],
"answer": "K-Nearest Neighbors Imputation",
"explanation": "KNN imputation predicts missing values based on neighboring records with similar patterns."
},
{
"id": 7,
"question": "What differentiates EDA from classical data analysis?",
"options": ["EDA uses assumptions first", "EDA lets data reveal models", "EDA focuses on formulas", "EDA avoids visualization"],
"answer": "EDA lets data reveal models",
"explanation": "EDA postpones assumptions, allowing data to reveal its underlying structure visually."
},
{
"id": 8,
"question": "Which plot type is best for identifying skewness or modality in a variable?",
"options": ["Histogram", "Pie Chart", "Stacked Bar", "Dot Plot"],
"answer": "Histogram",
"explanation": "Histograms display data distribution and identify patterns like skew or multi-modality."
},
{
"id": 9,
"question": "What is the purpose of 'Feature Scaling'?",
"options": ["To normalize file sizes", "To make features comparable in magnitude", "To remove missing data", "To enhance graphics"],
"answer": "To make features comparable in magnitude",
"explanation": "Scaling standardizes ranges so models don’t favor larger-valued features."
},
{
"id": 10,
"question": "Which method is best used for categorical data imputation?",
"options": ["Mean", "Median", "Mode", "Z-score"],
"answer": "Mode",
"explanation": "For categorical variables, the most frequent value (mode) replaces missing entries."
},
{
"id": 11,
"question": "Which paradigm order defines the EDA process?",
"options": ["Problem → Data → Model → Analysis", "Problem → Data → Analysis → Model", "Data → Model → Problem → Conclusion", "Model → Data → Analysis → Conclusion"],
"answer": "Problem → Data → Analysis → Model",
"explanation": "EDA focuses on analyzing data before imposing any statistical model."
},
{
"id": 12,
"question": "What is the key difference between Bayesian and Classical paradigms?",
"options": ["Bayesian uses visual data only", "Bayesian incorporates prior beliefs", "Bayesian ignores probability", "Classical focuses on outliers"],
"answer": "Bayesian incorporates prior beliefs",
"explanation": "Bayesian analysis integrates prior knowledge into statistical inference."
},
{
"id": 13,
"question": "Which statement best describes data cleaning best practices?",
"options": ["Always delete missing data", "Document changes and keep raw copies", "Skip standardization", "Impute values randomly"],
"answer": "Document changes and keep raw copies",
"explanation": "Transparency ensures reproducibility and preserves original data integrity."
},
{
"id": 14,
"question": "Which visualization best shows outliers in a dataset?",
"options": ["Box Plot", "Pie Chart", "Bar Chart", "Line Graph"],
"answer": "Box Plot",
"explanation": "Box plots identify outliers through whiskers and individual data points."
},
{
"id": 15,
"question": "Which scaling technique preserves distribution shape but centers data to mean 0?",
"options": ["Normalization", "Standardization", "Log Transform", "Encoding"],
"answer": "Standardization",
"explanation": "Standardization uses z-score transformation to center data and preserve its shape."
},
{
"id": 89,
"question": "What is the correct order of the 5 stages in the paradigm of EDA (Exploratory Data Analysis)?",
"options": [
  "Problem, Data, Analysis, Model, Conclusion",
  "Data, Problem, Analysis, Model, Conclusion",
  "Problem, Data, Model, Analysis, Conclusion",
  "Problem, Analysis, Data, Model, Conclusion"
],
"answer": "Problem, Data, Analysis, Model, Conclusion",
"explanation": "The EDA paradigm follows the sequence: defining the Problem, gathering Data, performing Analysis, building a Model, and drawing a Conclusion."
},
{
"id": 90,
"question": "A researcher is analyzing exam scores of 100 students. Most scores are clustered between 70 and 85, but three students scored above 98, and one student scored 30. The researcher notices that the mean is much higher than the majority of the scores. Which measure of central tendency would provide the most accurate representation of the 'typical' student performance in this case, and why?",
"options": [
  "Standard deviation, because it measures data spread.",
  "Range, because it shows the difference between highest and lowest scores.",
  "Median, because it reduces the influence of extreme values.",
  "Mode, because it emphasizes the most frequent score."
],
"answer": "Median, because it reduces the influence of extreme values.",
"explanation": "The median is robust to outliers and provides a better measure of central tendency for skewed data."
},
{
"id": 92,
"question": "What is the correct order of the 5 stages in the paradigm of Classical Data Analysis?",
"options": [
  "Problem, Data, Model, Analysis, Conclusion",
  "Problem, Data, Analysis, Model, Conclusion",
  "Model, Problem, Data, Analysis, Conclusion",
  "Data, Model, Problem, Analysis, Conclusion"
],
"answer": "Problem, Data, Model, Analysis, Conclusion",
"explanation": "The Classical Data Analysis paradigm follows the sequence: defining the Problem, gathering Data, imposing a Model, performing Analysis, and drawing a Conclusion."
},
{
"id": 95,
"question": "Which of the following is/are the goal/s of EDA?",
"options": [
  "uncover underlying structure",
  "fit into a given model",
  "test underlying assumptions",
  "detect outliers"
],
"answer": [
  "uncover underlying structure",
  "test underlying assumptions",
  "detect outliers"
],
"explanation": "The primary goals of Exploratory Data Analysis (EDA) are to uncover the underlying structure of the data, test assumptions, and detect outliers and anomalies."
}
]
},
{
"section": "Section B: Visualization Principles & Gestalt Design",
"questions": [
{
"id": 16,
"question": "What is the primary purpose of data visualization?",
"options": ["To make data look attractive", "To amplify human cognition", "To hide raw data", "To simplify equations"],
"answer": "To amplify human cognition",
"explanation": "Visualization enhances understanding through graphical representation."
},
{
"id": 17,
"question": "Which Gestalt principle refers to seeing incomplete shapes as complete forms?",
"options": ["Proximity", "Closure", "Continuity", "Similarity"],
"answer": "Closure",
"explanation": "The brain fills in gaps to perceive whole shapes even with missing parts."
},
{
"id": 18,
"question": "Which principle means visuals should communicate, not decorate?",
"options": ["Form Follows Function", "Expressiveness", "Simplicity", "Reduction"],
"answer": "Form Follows Function",
"explanation": "The visual’s form must match its intended purpose or message."
},
{
"id": 19,
"question": "Which Gestalt principle groups elements that are visually alike?",
"options": ["Connection", "Similarity", "Proximity", "Enclosure"],
"answer": "Similarity",
"explanation": "Similar shapes, colors, or textures are perceived as belonging together."
},
{
"id": 20,
"question": "Which visualization principle helps prevent viewer distraction?",
"options": ["Add color contrast", "Reduce the clutter", "Increase text labels", "Add multiple charts"],
"answer": "Reduce the clutter",
"explanation": "Simplifying visuals emphasizes important information."
},
{
"id": 21,
"question": "Which Gestalt principle indicates connected items are related?",
"options": ["Proximity", "Connection", "Continuity", "Closure"],
"answer": "Connection",
"explanation": "Lines or connections visually unify related data elements."
},
{
"id": 22,
"question": "What is the purpose of ‘Provide Context’ in visualization?",
"options": ["Explain what data means", "Add decorative colors", "Compress the chart", "Increase density"],
"answer": "Explain what data means",
"explanation": "Contextual information ensures correct interpretation of visuals."
},
{
"id": 23,
"question": "What is the benefit of starting with gray in design?",
"options": ["It reduces bias and forces purposeful color use", "It saves print ink", "It makes visuals darker", "It standardizes formatting"],
"answer": "It reduces bias and forces purposeful color use",
"explanation": "Neutral tones help emphasize only necessary color distinctions."
},
{
"id": 24,
"question": "What does ‘Expressiveness’ mean in visualization design?",
"options": ["Charts are colorful", "Visuals communicate all facts correctly", "Designs follow trends", "Text dominates graphics"],
"answer": "Visuals communicate all facts correctly",
"explanation": "Expressiveness ensures accuracy and completeness in data communication."
},
{
"id": 25,
"question": "What does the Gestalt principle of continuity describe?",
"options": ["Perceiving lines as continuous flow", "Grouping similar shapes", "Closing open gaps", "Differentiating colors"],
"answer": "Perceiving lines as continuous flow",
"explanation": "Viewers naturally follow smooth paths or patterns in visuals."
},
{
"id": 26,
"question": "Who are the founders of Gestalt Psychology?",
"options": ["Freud, Jung, and Adler", "Wertheimer, Köhler, and Koffka", "Pavlov, Skinner, and Watson", "Piaget, Chomsky, and Thorndike"],
"answer": "Wertheimer, Köhler, and Koffka",
"explanation": "These German psychologists introduced Gestalt theory in perception and learning."
},
{
"id": 27,
"question": "Why is audience consideration vital in visualization design?",
"options": ["To adjust style, clarity, and message", "To reduce dataset size", "To skip captions", "To make visuals abstract"],
"answer": "To adjust style, clarity, and message",
"explanation": "Designs should match audience needs for effective interpretation."
},
{
"id": 28,
"question": "Which visualization guideline advises integrating text and visuals directly?",
"options": ["Integrate graphics and text", "Avoid clutter", "Simplify design", "Show fewer details"],
"answer": "Integrate graphics and text",
"explanation": "Placing labels near data points reduces eye movement and confusion."
},
{
"id": 29,
"question": "Gestalt’s law of symmetry helps viewers perceive ______.",
"options": ["Chaotic patterns", "Balanced unified shapes", "Distant clusters", "Inconsistent alignment"],
"answer": "Balanced unified shapes",
"explanation": "Symmetrical arrangements naturally appear as cohesive wholes."
},
{
"id": 30,
"question": "Which principle ensures visuals are decoded quickly and correctly?",
"options": ["Effectiveness", "Expressiveness", "Context", "Accuracy"],
"answer": "Effectiveness",
"explanation": "Effectiveness improves speed and accuracy of viewer comprehension."
},
{
"id": 81,
"question": "In a dashboard, a set of icons represents different system functions. The icons are evenly sized and use the same color. However, those placed close to each other are naturally perceived as belonging to the same functional group, even though no boundary lines are drawn. This perceptual tendency is best explained by which Gestalt principle?",
"options": ["Closure", "Continuity", "Proximity", "Similarity"],
"answer": "Proximity",
"explanation": "The principle of Proximity states that objects that are close to one another are perceived as a group."
},
{
"id": 84,
"question": "An infographic on global trade uses circles of different colors to represent countries. Countries that belong to the same trade bloc are given the same color, while others are different. Even though the circles are scattered across the chart, viewers naturally group together the ones with the same color. This perceptual tendency is best explained by which Gestalt principle?",
"options": ["Proximity", "Continuity", "Closure", "Similarity"],
"answer": "Similarity",
"explanation": "The principle of Similarity states that objects that share visual characteristics (like color, shape, or size) are perceived as being related."
},
{
"id": 91,
"question": "This is a basic Data Visualization Principle which focuses on effect of fancy gauges and labels that can affect the clarity of the visuals.",
"options": ["Keep your audience in mind.", "Use Clear Axis Labels and Numbers", "Choose the right colors", "Provide Context"],
"answer": "Use Clear Axis Labels and Numbers",
"explanation": "Using clear and straightforward axis labels and numbers is crucial for clarity, avoiding confusion caused by overly decorative or complex visual elements."
}
]
},
{
"section": "Section C: Data & Image Models + Multivariate Visualization",
"questions": [
{
"id": 31,
"question": "Which term describes variables used to categorize or label data?",
"options": ["Nominal", "Ordinal", "Ratio", "Interval"],
"answer": "Nominal",
"explanation": "Nominal variables represent categories without inherent order."
},
{
"id": 32,
"question": "Which data type supports meaningful ranking but not precise distances?",
"options": ["Nominal", "Ordinal", "Interval", "Ratio"],
"answer": "Ordinal",
"explanation": "Ordinal variables have a rank order but no consistent difference between ranks."
},
{
"id": 33,
"question": "Which design criterion ensures visuals tell the truth and nothing but the truth?",
"options": ["Effectiveness", "Expressiveness", "Accuracy", "Integrity"],
"answer": "Expressiveness",
"explanation": "Expressiveness guarantees only factual and complete information is shown."
},
{
"id": 34,
"question": "Which dimension type acts as an independent variable in visualization?",
"options": ["Measure", "Dimension", "Feature", "Observation"],
"answer": "Dimension",
"explanation": "Dimensions describe categories or groupings used for analysis."
},
{
"id": 35,
"question": "What does PCA stand for?",
"options": ["Principal Component Analysis", "Partial Correlation Approach", "Parallel Coordinate Algorithm", "Pattern Clustering Assessment"],
"answer": "Principal Component Analysis",
"explanation": "PCA reduces dataset dimensionality by finding key components explaining most variance."
},
{
"id": 36,
"question": "In PCA, which component explains the most variance?",
"options": ["First Principal Component", "Last Principal Component", "Average Component", "Outlier Component"],
"answer": "First Principal Component",
"explanation": "The first component always captures the greatest variance among data variables."
},
{
"id": 37,
"question": "Which visualization uses multiple pairwise scatterplots to show relationships?",
"options": ["Scatterplot Matrix", "Parallel Coordinates", "Box Plot", "Bar Graph"],
"answer": "Scatterplot Matrix",
"explanation": "Scatterplot matrices visualize relationships across several variable pairs."
},
{
"id": 38,
"question": "Which visualization represents multivariate data using human facial features?",
"options": ["Chernoff Faces", "Star Plot", "Heatmap", "Histogram"],
"answer": "Chernoff Faces",
"explanation": "Each data variable maps to a facial attribute, aiding pattern recognition."
},
{
"id": 39,
"question": "Which multivariate visualization connects variables through parallel axes?",
"options": ["Parallel Coordinates", "Star Plot", "Heatmap", "Histogram"],
"answer": "Parallel Coordinates",
"explanation": "Parallel coordinate plots represent high-dimensional data across vertical axes."
},
{
"id": 40,
"question": "What statistical test checks sampling adequacy in factor analysis?",
"options": ["Bartlett’s Test", "KMO Measure", "T-Test", "Z-Test"],
"answer": "KMO Measure",
"explanation": "The Kaiser-Meyer-Olkin measure evaluates dataset suitability for factor analysis."
},
{
"id": 41,
"question": "What visualization maps quantitative variables to color intensity?",
"options": ["Heatmap", "Boxplot", "Bar Chart", "Violin Plot"],
"answer": "Heatmap",
"explanation": "Heatmaps use color gradients to represent value intensity across two dimensions."
},
{
"id": 42,
"question": "In PCA, what do eigenvalues represent?",
"options": ["Variance explained by each component", "Error term", "Regression slope", "Skewness of data"],
"answer": "Variance explained by each component",
"explanation": "Eigenvalues quantify how much variance each component contributes."
},
{
"id": 43,
"question": "Which geometric visualization arranges multiple small plots in a grid layout?",
"options": ["Trellis Display", "Scatterplot Matrix", "Hyperbox", "Bar Grid"],
"answer": "Trellis Display",
"explanation": "Trellis displays show subplots conditioned on variable levels."
},
{
"id": 44,
"question": "What does 'Hyperbox' represent in geometric visualization?",
"options": ["2D projection of multidimensional data", "Binary tree", "Bar pattern", "Circular plot"],
"answer": "2D projection of multidimensional data",
"explanation": "A hyperbox visualizes multi-dimensional data relations in a constrained 2D form."
},
{
"id": 45,
"question": "What is the main purpose of data transformation?",
"options": ["To manipulate data for better interpretability", "To remove labels", "To randomize results", "To hide patterns"],
"answer": "To manipulate data for better interpretability",
"explanation": "Transformations enhance visualization and modeling by adjusting scale or distribution."
},
{
"id": 82,
"question": "Which of the following is NOT a Tableau field data type?",
"options": ["Number", "Boolean", "String", "Float"],
"answer": "Float",
"explanation": "Float is not a Tableau field data type. The common data types are: String, Number/Integer, Date, Date & Time, Boolean, Geographic, and Cluster/Mixed values."
},
{
"id": 86,
"question": "Which of the following are associated statistics for Factor Analysis?",
"options": ["Bartlett's test of sphericity", "Partial Least Squares", "Hyperbox", "Correlation Matrix"],
"answer": ["Bartlett's test of sphericity", "Correlation Matrix"],
"explanation": "Both Bartlett's test of sphericity and the Correlation Matrix are key statistics used in Factor Analysis to assess the suitability of the data for factor reduction."
},
{
"id": 88,
"question": "This is a plot of the eigenvalues against the number of factors in order of extraction.",
"options": ["Communality", "Factor scores", "KMO", "scree plot"],
"answer": "scree plot",
"explanation": "A scree plot is a graphical tool used in factor analysis to determine the number of factors to retain by plotting eigenvalues in descending order."
},
{
"id": 93,
"question": "Principal Component Analysis can be used to",
"options": [
  "Find patterns in high-dimensional data",
  "Determine data distribution",
  "Reduce number of dimensions in data",
  "Find an anomaly"
],
"answer": [
  "Find patterns in high-dimensional data",
  "Reduce number of dimensions in data"
],
"explanation": "PCA is primarily used for dimensionality reduction and identifying patterns (principal components) in high-dimensional datasets."
}
]
},
{
"section": "Section D: Data Storytelling & Communication",
"questions": [
{
"id": 46,
"question": "What is the main goal of data storytelling?",
"options": ["To summarize data through engaging narratives", "To replace data analysis", "To hide complexity", "To automate dashboards"],
"answer": "To summarize data through engaging narratives",
"explanation": "Storytelling translates insights into understandable, emotional narratives."
},
{
"id": 47,
"question": "Which of the following is NOT a key element of data storytelling?",
"options": ["Data", "Narrative", "Visuals", "Assumptions"],
"answer": "Assumptions",
"explanation": "Effective storytelling combines data, visuals, and narrative—not untested assumptions."
},
{
"id": 48,
"question": "Why is storytelling effective in data communication?",
"options": ["It triggers memory and emotion", "It complicates analysis", "It hides errors", "It minimizes visuals"],
"answer": "It triggers memory and emotion",
"explanation": "Stories engage both cognitive and emotional centers, improving retention."
},
{
"id": 49,
"question": "Which element ties data and visuals together coherently?",
"options": ["Narrative", "Style", "Interactivity", "Dashboard"],
"answer": "Narrative",
"explanation": "The narrative weaves context and insights around data visuals."
},
{
"id": 50,
"question": "Which of the following is a characteristic of a good data story?",
"options": ["Emotional connection", "Complex language", "Ambiguity", "Lengthy explanations"],
"answer": "Emotional connection",
"explanation": "Emotional appeal makes stories memorable and persuasive."
},
{
"id": 51,
"question": "According to LinkedIn’s 2022 report, where does data storytelling rank among top skills?",
"options": ["1st", "3rd", "5th", "10th"],
"answer": "5th",
"explanation": "It’s the 5th most important skill globally due to rising demand in data literacy."
},
{
"id": 52,
"question": "What is 'Story Framing' in data storytelling?",
"options": ["Deciding which insights to highlight", "Adding random visuals", "Describing all data", "Avoiding structure"],
"answer": "Deciding which insights to highlight",
"explanation": "Framing focuses the narrative around key findings for clarity."
},
{
"id": 53,
"question": "Which benefit of storytelling supports decision-making?",
"options": ["Simplifies insights for stakeholders", "Removes human element", "Automates modeling", "Reduces communication"],
"answer": "Simplifies insights for stakeholders",
"explanation": "Clear storytelling allows non-technical audiences to act on data insights."
},
{
"id": 54,
"question": "Which is a challenge of data storytelling?",
"options": ["Risk of misleading visuals", "Too many visual tools", "Overuse of narration", "Color redundancy"],
"answer": "Risk of misleading visuals",
"explanation": "Improper visualization choices can distort or miscommunicate insights."
},
{
"id": 55,
"question": "In a good data story, who often plays the 'hero'?",
"options": ["The audience or decision-maker", "The dataset", "The analyst", "The software"],
"answer": "The audience or decision-maker",
"explanation": "Stories resonate best when the audience identifies as the hero who benefits from insights."
},
{
"id": 71,
"question": "What was the initial focus of data storytelling when it first emerged?",
"options": ["Interactive experiences", "Visual appeal", "Artificial Intelligence", "Predictive analytics"],
"answer": "Visual appeal"
},
{
"id": 72,
"question": "You are invited to present your groundbreaking discovery of a new celestial phenomenon to a non-specialist business leader at a science outreach event. You decide to include few key points in your presentation to inform what is this discovery and why it is important. Review these points given below and identify which of these would help to create an impactful data story?",
"options": ["Use non-technical visualizations that capture the essence of discovery correctly", "Avoid any visual aids to maintain a formal presentation style", "Showcase the depth of scientific analysis by sharing a technical research"],
"answer": "Use non-technical visualizations that capture the essence of discovery correctly"
},
{
"id": 73,
"question": "What is the purpose of data storytelling?",
"options": ["To collect and record data", "To entertain the audience with captivating narratives", "To present data objectively and neutrally", "To effectively communicate insights from data using narratives and visualizations"],
"answer": "To effectively communicate insights from data using narratives and visualizations"
},
{
"id": 74,
"question": "Creating a fantastic data story is like making a great sandwich. What are the must-have ingredients?",
"options": ["You only need the data bread – because carbs are key.", "Load it up with colorful veggies – visuals are everything.", "A delicious tale between two slices of narrative – who needs data or visuals?", "The secret sauce is in combining data, visuals, and a sprinkle of storytelling."],
"answer": "The secret sauce is in combining data, visuals, and a sprinkle of storytelling."
},
{
"id": 75,
"question": "You are leading a data storytelling project aimed at communicating complex financial trends to a diverse audience, including individuals with limited financial knowledge. How would you apply the principle of simplifying complex information to ensure effective understanding and engagement?",
"options": ["Creating an infographic that visually represents the rise and fall of stock prices, accompanied by simple explanations in non-technical language", "Presenting a detailed line graph showcasing stock market fluctuations without additional annotations or explanations", "Providing an extensive historical overview of the financial market's evolution without directly connecting it to the current trends", "Using financial terminology extensively to convey the nuances of market dynamics"],
"answer": "Creating an infographic that visually represents the rise and fall of stock prices, accompanied by simple explanations in non-technical language"
},
{
"id": 76,
"question": "What is data storytelling?",
"options": ["A form of ancient art", "A predictive system", "Using charts and graphs", "An evolution of human communication"],
"answer": "An evolution of human communication"
},
{
"id": 77,
"question": "In data storytelling, the ability to convey complex information in a simple and understandable manner is crucial. Consider the following excerpts from a data story and identify which one demonstrates effective language simplification. Select one correct answer.",
"options": ["Employing sophisticated statistical models, we gleaned insights into the intricate interplay of variables influencing sales trajectories within the e-commerce landscape.", "By looking at the numbers, we figured out what makes customers buy and how the market is doing. This helps us make good choices for our online store.", "The quantitative analysis of the synergies between consumer behaviors and market dynamics substantiates the pragmatic application of strategic interventions in the e-commerce domain.", "Utilizing data, we found out what customers like and how the market is doing. This helps us make smart decisions for our online store."],
"answer": "Utilizing data, we found out what customers like and how the market is doing. This helps us make smart decisions for our online store."
},
{
"id": 78,
"question": "In the data storytelling adventure, what's the data's starring role?",
"options": ["The backstage manager, ensuring everything runs smoothly", "The audience, because who really pays attention to the details anyway", "The leading character, driving the plot and stealing the show", "The supporting actor, there to fill in the gaps when needed"],
"answer": "The leading character, driving the plot and stealing the show"
},
{
"id": 79,
"question": "Which of the following is true regarding the emotional impact and connection with the audience in data storytelling? Select the correct response.",
"options": ["Data stories should evoke emotions and create a connection with the audience.", "Data stories can evoke emotions, but they don't necessarily create a connection with the audience.", "Creating an emotional impact in data storytelling is a distraction.", "Emotional connection is irrelevant in data storytelling."],
"answer": "Data stories should evoke emotions and create a connection with the audience."
},
{
"id": 80,
"question": "You are conducting a data-driven investigation for a public health issue. How can you apply the lessons learned from Dr. John Snow's approach, including data collection, analysis, visualization, and storytelling, to effectively communicate your findings and inspire action?",
"options": ["Combine accurate data collection, careful analysis, impactful visualizations, and engaging storytelling to convey insights and inspire action", "Use only statistical techniques for analysis, avoiding hands-on approaches", "Provide raw data without any additional context to maintain objectivity", "Create visualizations without considering the narrative aspect of the data"],
"answer": "Combine accurate data collection, careful analysis, impactful visualizations, and engaging storytelling to convey insights and inspire action"
},
{
"id": 85,
"question": "Creating a fantastic data story is like making a great sandwich. What are the must-have ingredients?",
"options": [
  "You only need the data bread – because carbs are key.",
  "Load it up with colorful veggies – visuals are everything.",
  "A delicious tale between two slices of narrative – who needs data or visuals?",
  "The secret sauce is in combining data, visuals, and a sprinkle of storytelling."
],
"answer": "The secret sauce is in combining data, visuals, and a sprinkle of storytelling.",
"explanation": "A compelling data story requires a combination of accurate data, engaging visuals, and a clear narrative to be effective."
}
]
},
{
"section": "Section E: Chart Types & Analytical Applications",
"questions": [
{
"id": 56,
"question": "Which chart type best compares multiple categorical variables?",
"options": ["Stacked Bar", "Pie Chart", "Line Graph", "Histogram"],
"answer": "Stacked Bar",
"explanation": "Stacked bars show parts of a whole across multiple categories."
},
{
"id": 57,
"question": "What does a diverging bar chart emphasize?",
"options": ["Positive and negative differences", "Category totals", "Individual rankings", "Color usage"],
"answer": "Positive and negative differences",
"explanation": "Diverging bars visualize how values deviate from a central baseline."
},
{
"id": 58,
"question": "Which chart type uses bubbles to compare magnitude?",
"options": ["Bubble Chart", "Histogram", "Sankey Diagram", "Heatmap"],
"answer": "Bubble Chart",
"explanation": "Bubble size encodes magnitude, useful for comparative multi-variable visuals."
},
{
"id": 59,
"question": "Which time-series chart displays small, word-sized trends?",
"options": ["Sparkline", "Bump Chart", "Gantt Chart", "Ribbon Graph"],
"answer": "Sparkline",
"explanation": "Sparklines show mini trendlines for compact visual summaries."
},
{
"id": 60,
"question": "Which chart displays ranks over time?",
"options": ["Bump Chart", "Bar Chart", "Dot Plot", "Box Plot"],
"answer": "Bump Chart",
"explanation": "Bump charts visualize rank changes across time periods or categories."
},
{
"id": 61,
"question": "Which chart type stacks data symmetrically on both sides of a central axis?",
"options": ["Streamgraph", "Area Chart", "Scatterplot", "Horizon Chart"],
"answer": "Streamgraph",
"explanation": "Streamgraphs display stacked data where the centerline does not represent zero."
},
{
"id": 62,
"question": "Which chart type is ideal for showing composition changes over time?",
"options": ["Stacked Area Chart", "Scatterplot", "Pie Chart", "Gantt Chart"],
"answer": "Stacked Area Chart",
"explanation": "Stacked area charts emphasize how individual series contribute to a total across time."
},
{
"id": 63,
"question": "What is the purpose of a Gantt Chart?",
"options": ["To show project timelines and durations", "To compare categories", "To display geographic data", "To visualize rank changes"],
"answer": "To show project timelines and durations",
"explanation": "Gantt charts map tasks and schedules over time for planning and tracking."
},
{
"id": 64,
"question": "Which chart type is used for visualizing flow and proportions between categories?",
"options": ["Sankey Diagram", "Bar Chart", "Pie Chart", "Dot Plot"],
"answer": "Sankey Diagram",
"explanation": "Sankey diagrams show proportional flows between nodes or stages."
},
{
"id": 65,
"question": "Which chart is best for showing differences between two data points per category?",
"options": ["Dot Plot (Dumbbell Chart)", "Histogram", "Box Plot", "Streamgraph"],
"answer": "Dot Plot (Dumbbell Chart)",
"explanation": "Dumbbell charts highlight before-and-after or paired comparisons."
},
{
"id": 66,
"question": "What do heatmaps and horizon charts have in common?",
"options": ["They both encode data with color", "They both show ranks", "They are 3D charts", "They use circles to represent values"],
"answer": "They both encode data with color",
"explanation": "Both use color intensity to convey magnitude or change."
},
{
"id": 67,
"question": "Which chart type is most effective for comparing trends over years?",
"options": ["Line Chart", "Pie Chart", "Box Plot", "Bar Graph"],
"answer": "Line Chart",
"explanation": "Line charts efficiently track continuous change across time intervals."
},
{
"id": 68,
"question": "Why should dual-axis line charts be used cautiously?",
"options": ["They can mislead due to different scales", "They are outdated", "They require colors", "They use 3D effects"],
"answer": "They can mislead due to different scales",
"explanation": "Dual axes can distort relationships if scales are inconsistent."
},
{
"id": 69,
"question": "Which chart type best shows sequential processes or hierarchies?",
"options": ["Flowchart", "Dot Plot", "Line Chart", "Heatmap"],
"answer": "Flowchart",
"explanation": "Flowcharts display step-by-step processes or decision trees."
},
{
"id": 70,
"question": "Which statement best summarizes good visualization design?",
"options": ["Clarity over complexity, insight over aesthetics", "Aesthetics before clarity", "Quantity over quality", "Color over accuracy"],
"answer": "Clarity over complexity, insight over aesthetics",
"explanation": "Effective design prioritizes clear insight communication rather than decoration."
},
{
"id": 83,
"question": "Line chart is one of the most familiar data visualizations for showing categorical comparisons.",
"options": ["True", "False"],
"answer": "False",
"explanation": "Line charts are best for showing trends over time. Bar charts are better for categorical comparisons."
},
{
"id": 94,
"question": "Area charts are line graphs with the area below the line filled in which gives the series more visual weight.",
"options": ["True", "False"],
"answer": "True",
"explanation": "This statement accurately describes an area chart, which emphasizes volume and trends over time by filling the area under the line."
}
]
},
{
"section": "Section F: Distribution & Uncertainty Visualization",
"questions": [
    {
      "id": 96,
      "question": "What is the primary function of a histogram?",
      "options": [
        "To show relationships between two variables",
        "To divide a sample into intervals (bins) and show the number of observations in each",
        "To track a value over time",
        "To compare parts of a whole"
      ],
      "answer": "To divide a sample into intervals (bins) and show the number of observations in each",
      "explanation": "Histograms are used to visualize the distribution of numerical data by grouping numbers into ranges (bins) and showing the frequency of observations in each bin."
    },
    {
      "id": 97,
      "question": "A data distribution with a long tail to the right is described as:",
      "options": [
        "Left-skewed",
        "Symmetric",
        "Right-skewed",
        "Bimodal"
      ],
      "answer": "Right-skewed",
      "explanation": "A right-skewed (or positively skewed) distribution has a long tail extending to the right, indicating that most values are clustered on the left side."
    },
    {
      "id": 98,
      "question": "Which chart combines a bar chart for individual values in descending order and a line graph for the cumulative total?",
      "options": [
        "Histogram",
        "Pareto Chart",
        "Waterfall Chart",
        "Gantt Chart"
      ],
      "answer": "Pareto Chart",
      "explanation": "A Pareto chart is a compound chart that highlights the most significant factors among a set of variables, often following the 80/20 rule."
    },
    {
      "id": 99,
      "question": "Pyramid charts are a type of diverging bar chart typically used to visualize:",
      "options": [
        "Financial performance over time",
        "Project timelines and tasks",
        "Population-based metrics like age and gender distribution",
        "Flows between different categories"
      ],
      "answer": "Population-based metrics like age and gender distribution",
      "explanation": "Population pyramids are a classic example, showing the distribution of various age groups in a population, typically split by gender."
    },
    {
      "id": 100,
      "question": "What is the simplest way to visualize uncertainty or a margin of error on a chart?",
      "options": [
        "Error bars",
        "Gradient fills",
        "Dashed lines",
        "Annotations"
      ],
      "answer": "Error bars",
      "explanation": "Error bars are small markers on bar or line charts that denote the margin of error or confidence interval for a data point."
    },
    {
      "id": 101,
      "question": "In a standard box-and-whisker plot, what does the line inside the box represent?",
      "options": [
        "The mean",
        "The mode",
        "The median (50th percentile)",
        "The interquartile range"
      ],
      "answer": "The median (50th percentile)",
      "explanation": "The box in a box plot represents the interquartile range (IQR), and the line within it marks the median of the dataset."
    },
    {
      "id": 102,
      "question": "Which of these is NOT a standard component of a box-and-whisker plot?",
      "options": [
        "Median",
        "Hinges (Quartiles)",
        "Whiskers",
        "Mean"
      ],
      "answer": "Mean",
      "explanation": "A standard box plot displays the five-number summary: minimum, first quartile (Q1), median, third quartile (Q3), and maximum. It does not typically show the mean."
    },
    {
      "id": 103,
      "question": "A candlestick chart is similar to a box plot but is typically used to represent what type of data?",
      "options": [
        "Geographical data",
        "Survey responses",
        "Prices of stocks, bonds, and commodities over time",
        "Network connections"
      ],
      "answer": "Prices of stocks, bonds, and commodities over time",
      "explanation": "Candlestick charts show the high, low, open, and closing prices of a security for a specific period, making them essential in financial analysis."
    },
    {
      "id": 104,
      "question": "How does a violin plot provide more information than a box plot?",
      "options": [
        "It shows individual data points",
        "It shows the estimated shape of the entire distribution using kernel densities",
        "It includes the mean and standard deviation",
        "It is always colored to show sentiment"
      ],
      "answer": "It shows the estimated shape of the entire distribution using kernel densities",
      "explanation": "While a box plot shows summary statistics, a violin plot also shows the probability density of the data at different values, revealing details like bimodality."
    },
    {
      "id": 105,
      "question": "What is a ridgeline plot?",
      "options": [
        "A 3D plot for visualizing mountain terrain",
        "A series of histograms or density plots for different groups, aligned on the same horizontal axis and overlapping vertically",
        "A chart that only shows the highest and lowest points in a dataset",
        "A line chart with color gradients"
      ],
      "answer": "A series of histograms or density plots for different groups, aligned on the same horizontal axis and overlapping vertically",
      "explanation": "Ridgeline plots (also known as joyplots) are effective for comparing the distributions of a variable across multiple categories."
    },
    {
      "id": 106,
      "question": "Which plot 'jitters' data points to prevent overlap and ensure each point is visible?",
      "options": [
        "Strip plot",
        "Beeswarm plot",
        "Scatter plot",
        "Dot plot"
      ],
      "answer": "Beeswarm plot",
      "explanation": "A beeswarm plot is a one-dimensional scatter plot that adjusts the position of points to avoid overlap, creating a 'swarm' effect."
    },
    {
      "id": 107,
      "question": "What design technique uses uneven or 'sketchy' edges to communicate a sense of uncertainty or imprecision?",
      "options": [
        "Using a grayscale color palette",
        "Applying a hand-drawn look",
        "Increasing the chart's opacity",
        "Adding 3D effects"
      ],
      "answer": "Applying a hand-drawn look",
      "explanation": "The hand-drawn or sketchy aesthetic intentionally looks less precise, which can be useful for conveying that the data itself is an estimate or subject to uncertainty."
    },
    {
      "id": 108,
      "question": "A raincloud plot is a combination of which elements to provide a comprehensive view of the data distribution?",
      "options": [
        "A density plot, a box plot, and the raw data points (jitter plot)",
        "A bar chart and a line graph",
        "A pie chart and a histogram",
        "A scatter plot and a heatmap"
      ],
      "answer": "A density plot, a box plot, and the raw data points (jitter plot)",
      "explanation": "The raincloud plot combines multiple visualizations to give a rich view of the data, showing the overall distribution, summary statistics, and the individual data points."
    },
    {
      "id": 109,
      "question": "What type of chart displays data using numerical values where 'stems' are the leading digits and 'leaves' are the trailing digits?",
      "options": [
        "Dot Plot",
        "Strip Plot",
        "Stem-and-leaf plot",
        "Heatmap"
      ],
      "answer": "Stem-and-leaf plot",
      "explanation": "A stem-and-leaf plot is a method for presenting quantitative data in a graphical format, similar to a histogram, to assist in visualizing the shape of a distribution."
    }
]
}
]
};
