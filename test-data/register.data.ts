export const registerData = {
    emptyAll: {
        username: '',
        password: '',
        confirmPassword: '',
    },
    emptyUsername: {
        username: '',
        password: '123456',
        confirmPassword: '123456'
    },
    emptyPassword: {
        username: 'hihihehe',
        password: '',
        confirmPassword: '123456'
    },
    minimumPassword: {
        username: 'hihihehe',
        password: '12',
        confirmPassword: '12'
    },
    passwordMismatch: {
        username: 'hihihehe',
        password: '123456',
        confirmPassword: '654321'
    }
}