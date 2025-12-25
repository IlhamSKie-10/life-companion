import numpy as np

def generate_insights(df):
    insights = []

    weekly = df.groupby("week")["score"].mean()
    trend = np.polyfit(range(len(weekly)), weekly, 1)[0]

    if trend < -0.3:
        insights.append(
            "Consistency shows a downward trend over recent weeks. This may reflect fatigue rather than loss of intent."
        )

    corr = df[["spiritual", "physical", "expense"]].corr()
    if corr.loc["physical", "expense"] > 0.6:
        insights.append(
            "Higher spending correlates with reduced physical activity. This may indicate compensatory behavior under stress."
        )

    return insights
