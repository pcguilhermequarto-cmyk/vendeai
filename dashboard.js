
document.addEventListener("DOMContentLoaded", async () => {
    const companyName = document.getElementById("company-name");
    const logout = document.getElementById("logout");
    const customersButton = document.getElementById("customers");
    const appointmentsButton = document.getElementById("appointments");

    const { data: { user }, error } =
        await supabaseClient.auth.getUser();

    if (error || !user) {
        window.location.href = "login.html";
        return;
    }

    const { data: company, error: companyError } =
        await supabaseClient
            .from("companies")
            .select("name")
            .eq("owner_id", user.id)
            .maybeSingle();

    if (companyError || !company) {
        companyName.textContent = "Empresa não encontrada.";
    } else {
        companyName.textContent = company.name;
    }

    customersButton.addEventListener("click", () => {
        window.location.href = "clientes.html";
    });

    appointmentsButton.addEventListener("click", () => {
        window.location.href = "agendamentos.html";
    });

    logout.addEventListener("click", async () => {
        await supabaseClient.auth.signOut();
        window.location.href = "login.html";
    });
});
