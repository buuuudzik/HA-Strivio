from homeassistant import config_entries


class StrivioFlow(config_entries.ConfigFlow, domain="strivio"):
    VERSION = 1

    async def async_step_user(self, user_input=None):
        await self.async_set_unique_id("strivio")
        self._abort_if_unique_id_configured()
        return self.async_create_entry(title="Strivio", data={})
