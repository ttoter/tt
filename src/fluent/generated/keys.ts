import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '29751822b50449aa9959d771614e7a26'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '66d5109472ee46a89ed06cb112f4e66f'
                    }
                }
            }
        }
    }
}
