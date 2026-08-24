from flask import Flask, render_template, request, redirect, url_for, session, flash
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime

app = Flask(__name__, static_folder='static', template_folder='templates')

# --- CONFIG ---
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
app.config['SECRET_KEY'] = 'cruftcy_gold_standard_2026'
db = SQLAlchemy(app)

# --- MODELS ---
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)
    orders = db.relationship('Order', backref='customer', lazy=True)

class Order(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    item_name = db.Column(db.String(100), default="Heritage Collection")
    amount = db.Column(db.Integer, default=23500)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    date_ordered = db.Column(db.DateTime, default=datetime.utcnow)

with app.app_context():
    db.create_all()

# --- ROUTES ---

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/auth.html', methods=['GET', 'POST'])
def auth():
    if request.method == 'POST':
        action = request.form.get('action') # signup or login
        user_nm = request.form.get('username')
        pass_wd = request.form.get('password')

        if action == 'signup':
            hashed_pw = generate_password_hash(pass_wd, method='pbkdf2:sha256')
            new_user = User(username=user_nm, password=hashed_pw)
            db.session.add(new_user)
            db.session.commit()
            flash('Account created! Please login.')
            return redirect(url_for('auth'))

        else: # login
            user = User.query.filter_by(username=user_nm).first()
            if user and check_password_hash(user.password, pass_wd):
                session['user_id'] = user.id
                session['username'] = user.username
                return redirect(url_for('profile'))
            else:
                flash('Invalid Credentials')
    
    return render_template('auth.html')

@app.route('/profile.html')
def profile():
    if 'user_id' not in session:
        return redirect(url_for('auth'))
    
    user_orders = Order.query.filter_by(user_id=session['user_id']).all()
    return render_template('profile.html', username=session['username'], orders=user_orders)

@app.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('home'))

@app.route('/checkout.html')
def checkout():
    return render_template('checkout.html')

@app.route('/complete_payment', methods=['POST'])
def complete_payment():
    if 'user_id' not in session:
        return redirect(url_for('auth'))
        
    new_order = Order(user_id=session['user_id'])
    db.session.add(new_order)
    db.session.commit()
    return redirect(url_for('profile'))

# Catch-all for other pages
@app.route('/<page>')
def show_page(page):
    return render_template(page)

if __name__ == '__main__':
    app.run(debug=True)