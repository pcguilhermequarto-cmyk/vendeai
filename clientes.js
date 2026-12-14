
document.addEventListener("DOMContentLoaded", async () => {
    const form = document.getElementById("customer-form");
    const list = document.getElementById("customer-list");
    const message = document.getElementById("message");

    const { data: { user }, error: authError } =
        await supabaseClient.auth.getUser();

    if (authError || !user) {
        window.location.href = "login.html";
        return;
    }

    const { data: company, error: companyError } =
        await supabaseClient
            .from("companies")
            .select("id")
            .eq("owner_id", user.id)
            .maybeSingle();

    if (companyError || !company) {
        list.textContent = "Empresa não encontrada.";
        return;
    }

    const companyId = company.id;

    async function loadCustomers() {
        list.textContent = "Carregando...";

        const { data, error } = await supabaseClient
            .from("customers")
            .select("id, name, phone, notes")
            .eq("company_id", companyId)
            .order("created_at", { ascending: false });

        if (error) {
            list.textContent = "Erro ao carregar clientes.";
            return;
        }

        list.replaceChildren();

        if (!data || data.length === 0) {
            list.textContent = "Nenhum cliente cadastrado ainda.";
            return;
        }

        data.forEach(customer => {
            const item = document.createElement("div");
            const name = document.createElement("h3");
            const phone = document.createElement("p");
            const notes = document.createElement("p");

            name.textContent = customer.name;
            phone.textContent = customer.phone || "Sem telefone";
            notes.textContent = customer.notes || "";

            item.append(name, phone, notes);
            list.appendChild(item);
        });
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("customer-name").value.trim();
        const phone = document.getElementById("customer-phone").value.trim();
        const notes = document.getElementById("customer-notes").value.trim();

        if (!name) return;

        message.textContent = "Salvando cliente...";

        const { error } = await supabaseClient
            .from("customers")
            .insert({
                company_id: companyId,
                name,
                phone,
                notes
            });

        if (error) {
            message.textContent = "Erro ao cadastrar: " + error.message;
            return;
        }

        message.textContent = "Cliente cadastrado com sucesso!";
        form.reset();

        await loadCustomers();
    });

    await loadCustomers();
});
