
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
            password
        });

        if (error) {
            message.textContent = "Erro: " + error.message;
            return;
        }

        if (!data.user) {
            message.textContent = "Não foi possível criar a conta.";
            return;
        }

        if (!data.session) {
            message.textContent =
                "Confira seu e-mail para confirmar a conta. Depois, entre na VendeAI.";
            return;
        }

        const { error: companyError } = await supabaseClient
            .from("companies")
            .insert({
                owner_id: data.user.id,
                name: company
            });

        if (companyError) {
            message.textContent =
                "Conta criada, mas houve um erro ao cadastrar a empresa: " +
                companyError.message;
            return;
        }

        message.textContent = "Empresa cadastrada com sucesso!";

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1500);
    });
});
