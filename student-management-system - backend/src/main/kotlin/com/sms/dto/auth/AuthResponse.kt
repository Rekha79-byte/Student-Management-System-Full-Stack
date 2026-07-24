data class AuthResponse(

    val message: String,

    val token: String? = null,

    val role: String? = null,

    val username: String? = null,

    val email: String? = null
)