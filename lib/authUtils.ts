
/**
 * Traduz mensagens de erro do Supabase Auth para Português.
 */
export const translateAuthError = (message: string): string => {
    const lowercaseMessage = message.toLowerCase();

    if (lowercaseMessage.includes('invalid login credentials')) {
        return 'Credenciais de login inválidas. Verifica o teu email e palavra-passe.';
    }

    if (lowercaseMessage.includes('email not confirmed')) {
        return 'O teu email ainda não foi confirmado. Verifica a tua caixa de entrada.';
    }

    if (lowercaseMessage.includes('user not found')) {
        return 'Utilizador não encontrado.';
    }

    if (lowercaseMessage.includes('password is too short')) {
        return 'A palavra-passe é demasiado curta.';
    }

    if (lowercaseMessage.includes('rate limit exceeded')) {
        return 'Demasiadas tentativas. Por favor, tenta mais tarde.';
    }

    // Fallback para mensagens genéricas ou não mapeadas
    return message || 'Ocorreu um erro inesperado. Tenta novamente.';
};
