# Price Optimizer
####  A platform to forecast and optimize product prices, helping businesses maximize growth and efficiency.

---

## Key Features
1. Role-based access control  
2. Product price optimization  
3. Forecast price  
4. Filter by category  
5. Apply filters like price  

---

## Failures / Challenges
1. API integration with frontend failed  
2. Product price optimization API broke  
3. Search feature remained incomplete  

---

## Key Learnings
1. Should have started planning backend system design first rather than directly developing user interfaces  
2. Could have followed a more structured approach  
3. Software testing is not optional — it must happen!  
4. Build few features but finish them end-to-end rather building all partial, if 
   version 1.0 is good 1.1 can be more better


## User Interfaces:

1. Login Page  
   ![Login Page](./assets/login-page.png)

2. Create User  
   ![Create User](./assets/create-user.png)

3. Home Page 1  
   ![Home Page 1](./assets/home-page1.png)

4. Home Page 2  
   ![Home Page 2](./assets/home-page2.png)

5. Create and Manage Products  
   ![Create and Manage Products](./assets/create-and-manage-products.png)

6. Add New Product  
   ![Add New Product](./assets/add-new-product.png)

7. Demand Forecast  
   ![Demand Forecast](./assets/demand-forecast.png)

8. Filters  
   ![Filters](./assets/filters.png)

9. Profile Icon  
   ![Profile Icon](./assets/profile-icon.png)

10. Price Optimizer  
    ![Price Optimizer](./assets/price-optimizer.png)

### 11. RBAC control Admin
![Price Optimizer](./assets/Admin-RBAC-management.png)
---

## Development Setup
---

## Prerequisites (minimum)
- Node.js (v22.x.x)
- Python 3.12
- PostgreSQL

---

## Quick dev setup

### 1) Clone
```bash
git clone https://github.com/BigSecret1/price-optimizer.git
cd price-optimizer
```

### 2) Start backend (Django)
```bash
# go to backend folder (adjust if named differently)
cd price-optimizer

# create & activate venv
python -m venv .venv
source .venv/bin/activate    # mac/linux
# .venv\Scripts\activate     # windows

pip install -r requirements.txt

Configure DATABASES = [] in settings.py

python manage.py migrate
python manage.py createsuperuser
python3 manage.py setup_roles

# start server on port 8000
python manage.py runserver
```

The backend API should now be reachable at `http://localhost:8000`.

---

### 3) Start frontend (Next.js)
Open a new terminal:

```bash
# from project root
cd  price-optimizer-web  
npm install

npm run dev
```

The frontend will run at `http://localhost:3000`. It should call the backend API at `http://localhost:8000`.

---

