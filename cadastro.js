
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("signup-form");
    const message = document.getElementById("message");

    if (!form) return;

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const company = document.getElementById("company").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        message.textContent = "Criando sua conta...";

        const { data, error } = await supabaseClient.auth.signUp({
            email,
            password,
            options: {
                data: {
                    company_name: company
                }
            }
        });

        if (error) {
            message.textContent = "Erro: " + error.message;
            return;
        }

        if (!data.session) {
            message.textContent =
                "Conta criada! Confira seu e-mail para confirmar o cadastro.";
            return;
        }

        message.textContent = "Conta criada com sucesso!";

        window.location.href = "dashboard.html";
    });
});
