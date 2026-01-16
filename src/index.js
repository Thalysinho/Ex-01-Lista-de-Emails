const express = require('express');
const path = require('path');

const app = express();

app.use(express.static('public'));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server funcioanndo no link http://localhost:${PORT}`);
});

let DB_emails = [];

app.get('/', (req, res) => {
    res.render('login')
})

app.post('/register', (req, res) => {
    const nome = req.body.nome
    const email = req.body.email
    if (!email) return res.send('O email é obrigatório!')

    DB_emails.push({ nome, email })
    res.redirect('/homepage')
})

app.get('/homepage', (req, res) => {
    res.render('homepage')
})

app.get('/cadastros', (req, res) => {
    res.render('cadastros', { usuarios: DB_emails })
})

app.post('/user/delete', (req, res) => {

    const { email, nome } = req.body
    DB_emails = DB_emails.filter(user => user.email !== email)
    console.log(`Usuário ${nome} deletado com sucesso!`)
    res.redirect('/cadastros')
})