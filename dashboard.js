
document.addEventListener("DOMContentLoaded", async () => {
    const companyName = document.getElementById("company-name");
    const logout = document.getElementById("logout");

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
        companyName.textContent =
            "Não foi possível encontrar sua empresa.";
    } else {
        companyName.textContent = company.name;
    }

    logout.addEventListener("click", async () => {
        await supabaseClient.auth.signOut();
        window.location.href = "login.html";
    });
});
