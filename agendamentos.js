
document.addEventListener("DOMContentLoaded", async () => {
    const form = document.getElementById("appointment-form");
    const list = document.getElementById("appointment-list");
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

    async function loadAppointments() {
        list.textContent = "Carregando...";

        const { data, error } = await supabaseClient
            .from("appointments")
            .select("id, description, scheduled_at, status, customers(name)")
            .eq("company_id", companyId)
            .order("scheduled_at", { ascending: true });

        if (error) {
            list.textContent = "Erro ao carregar agendamentos.";
            return;
        }

        list.replaceChildren();

        if (!data || data.length === 0) {
            list.textContent = "Nenhum agendamento cadastrado.";
            return;
        }

        data.forEach(appointment => {
            const item = document.createElement("div");
            const name = document.createElement("h3");
            const description = document.createElement("p");
            const date = document.createElement("p");

            name.textContent =
                appointment.customers?.name || "Cliente";

            description.textContent = appointment.description;

            date.textContent = new Date(
                appointment.scheduled_at
            ).toLocaleString("pt-BR");

            item.append(name, description, date);
            list.appendChild(item);
        });
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const customerName =
            document.getElementById("customer-name").value.trim();

        const description =
            document.getElementById("description").value.trim();

        const scheduledAt =
            document.getElementById("scheduled-at").value;

        if (!customerName || !description || !scheduledAt) return;

        message.textContent = "Criando agendamento...";

        const { data: customer, error: customerError } =
            await supabaseClient
                .from("customers")
                .select("id")
                .eq("company_id", companyId)
                .ilike("name", customerName)
                .limit(1)
                .maybeSingle();

        if (customerError || !customer) {
            message.textContent =
                "Cliente não encontrado. Cadastre-o primeiro na página Clientes.";
            return;
        }

        const { error } = await supabaseClient
            .from("appointments")
            .insert({
                company_id: companyId,
                customer_id: customer.id,
                description,
                scheduled_at: new Date(scheduledAt).toISOString(),
                status: "scheduled"
            });

        if (error) {
            message.textContent = "Erro: " + error.message;
            return;
        }

        message.textContent = "Agendamento criado com sucesso!";
        form.reset();

        await loadAppointments();
    });

    await loadAppointments();
});
