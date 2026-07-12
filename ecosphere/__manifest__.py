{
    "name": "EcoSphere ESG",
    "version": "1.0",
    "category": "Sustainability",
    "summary": "Enterprise ESG Operating System",
    "description": """
        EcoSphere ESG - Enterprise ESG Operating System
    """,
    "depends": [
        "base",
        "mail",
        "hr",
        "uom",
    ],
    "data": [
        "security/esg_security_groups.xml",
        "security/ir.model.access.csv",
        "security/esg_security_rules.xml",
        "views/esg_goal_views.xml",
        "views/esg_challenge_views.xml",
        "views/esg_csr_activity_views.xml",
        "views/esg_policy_views.xml",
        "views/esg_badge_views.xml",
        "views/esg_reward_views.xml",
        "views/esg_menu.xml",
    ],
    "demo": [],
    "application": True,
    "installable": True,
    "license": "LGPL-3",
}
