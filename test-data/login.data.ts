// Cách 1
export const validLoginData = {
    username: 'tomsmith',
    password: 'SuperSecretPassword!'
};

export const invalidLoginData = {
    username: 'wronguser',
    password: 'wrongpassword'
};

export const emptyUsernameData = {
    username: '',
    password: 'SuperSecretPassword!'
};

export const emptyPasswordData = {
    username: 'tomsmith',
    password: ''
};

// Cách 2
export const loginData = {
    valid: {
        username: 'tomsmith',
        password: 'SuperSecretPassword!'
    },
    invalid: {
        username: 'wronguser',
        password: 'wrongpassword'
    },
    emptyUsername: {
        username: '',
        password: 'SuperSecretPassword!'
    },
    emptyPassword: {
        username: 'tomsmith',
        password: ''
    }
};