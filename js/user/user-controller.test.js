const UserController = require("./user-controller");
const User = require("./user");

const userController = new UserController();

test('add user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    expect(userController.getUsers()).toContain(user);
  });

test('remove user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    userController.remove(user);
    expect(userController.users).not.toContain(user);
  });


  // Test de funcion add
  
test ('Agrega un usuario correctamente', () => {
    const user = new User(1, 'Juan', 'juan@gmail.com');
    userController.add(user);
    expect(userController.getUsers()).toContain(user);
});

//Test de funcion remove

test ('Elimina un usuario correctamente', () => {
    const user = new User(2, 'Maria', 'maria@gmail.com');
    userController.add(user);
    userController.remove(user);
    expect(userController.getUsers()).not.toContain(user);
});


//Test de findbyemail

test('findByEmail(): encuentra un usuario existente', () => {
  const user = new User(3, "Daniel", "daniel@gmail.com");
  userController.add(user);

  const foundUser = userController.findByEmail("daniel@gmail.com");

  expect(foundUser).toBe(user);
});

// Test donde devuelve undefined porque el correo no existe 

test('findByEmail(): devuelve undefined si el email no existe', () => {
  const user = new User(4, "Andrea", "andrea@mail.com");
  userController.add(user);

  const foundUser = userController.findByEmail("noexiste@mail.com");

  expect(foundUser).toBeUndefined();
});


// Test de findById

test('findById(): Muestra un usuario existente', () => {
  const user = new User(5, "Pedro", "pedro@mail.com");
  userController.add(user);

  const foundUser = userController.findById(5);

  expect(foundUser).toBe(user);
});

//Test donde el ID no existe

test('findById(): Muestra undefined si el id que está buscando existe', () => {
  const user = new User(6, "Lucia", "lucia@gmail.com");
  userController.add(user);

  const foundUser = userController.findById(99);

  expect(foundUser).toBeUndefined();
});

