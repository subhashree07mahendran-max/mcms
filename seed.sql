USE mcms_db;

-- MLA

INSERT INTO users
(
name,
email,
mobile,
password,
role
)
VALUES
(
'MLA Admin',
'mla@mcms.com',
'9876543210',
'admin123',
'MLA'
);

-- STAFF

INSERT INTO users
(
name,
email,
mobile,
password,
role
)
VALUES
(
'Staff User',
'staff@mcms.com',
'9876543211',
'staff123',
'Staff'
);

-- OFFICER

INSERT INTO officers
(
officer_code,
name,
department,
designation,
mobile,
email
)
VALUES
(
'OFF001',
'Public Works Officer',
'PWD',
'Executive Engineer',
'9876543220',
'officer@mcms.com'
);

-- CITIZEN

INSERT INTO users
(
name,
email,
mobile,
password,
role
)
VALUES
(
'Citizen One',
'citizen@mcms.com',
'9876543222',
'citizen123',
'Citizen'
);

-- PROJECT

INSERT INTO projects
(
project_code,
project_name,
description,
location,
budget,
progress,
status
)
VALUES
(
'PRJ001',
'Road Development',
'Village Road Improvement',
'Tamil Nadu',
5000000,
45,
'Ongoing'
);

-- FUND

INSERT INTO funds
(
fund_name,
project_id,
allocated_amount,
utilized_amount,
balance_amount
)
VALUES
(
'Road Fund',
1,
5000000,
2000000,
3000000
);

-- COMPLAINT

INSERT INTO complaints
(
complaint_no,
citizen_id,
assigned_officer,
title,
description,
category,
location,
status
)
VALUES
(
'CMP001',
3,
1,
'Water Supply Issue',
'No drinking water available',
'Water',
'Ward 5',
'Assigned'
);

-- NOTIFICATION

INSERT INTO notifications
(
user_id,
title,
message,
type
)
VALUES
(
1,
'Welcome',
'MCMS System Initialized',
'System'
);