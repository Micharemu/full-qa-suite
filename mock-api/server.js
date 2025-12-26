import jsonServer from 'json-server';

const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

server.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = router.db
    .get('users')
    .find({ username, password })
    .value();

  if (user) {
    res.status(200).json({ token: 'fake-jwt-token', role: user.role });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

server.use(router);
server.listen(3000, () => {
  console.log('Mock API running on http://localhost:3000');
});
