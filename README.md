# Varia WHT Template

A comprehensive NestJS template for Varia WHT projects, incorporating best practices, SOLID principles, and patterns extracted from existing Varia WHT repositories.

## Features

- NestJS Framework with TypeScript strict mode
- Modular Architecture with clear separation of concerns
- WebSocket Support for real-time communication
- Swagger Documentation with OpenAPI 3.0
- Compodoc Integration for code documentation
- Global Exception Handling with structured error responses
- Request/Response Logging with configurable log levels
- Validation Pipes with class-validator
- Configuration Management with environment variables
- Health Check Endpoints for monitoring
- CORS Configuration following security best practices
- Rate Limiting Ready for production use

## Project Structure

```
src/
├── api/                    # REST API modules
│   ├── health/            # Health check endpoints
│   ├── controllers/       # API controllers
│   ├── services/          # Business logic services
│   └── dto/              # Data transfer objects
├── websocket/             # WebSocket modules
│   ├── events/           # WebSocket gateways
│   ├── handlers/         # Message handlers
│   ├── dto/              # WebSocket DTOs
│   └── interfaces/       # WebSocket interfaces
├── common/                # Shared modules
│   ├── dto/              # Common DTOs (pagination, base response)
│   ├── interfaces/       # Common interfaces
│   ├── constants/        # Application constants
│   ├── utils/            # Utility functions
│   ├── exceptions/       # Exception filters
│   ├── logging/          # Logging interceptors
│   ├── validation/       # Validation pipes
│   └── middleware/       # Custom middleware
├── config/               # Configuration modules
│   └── app-config/      # Application configuration service
├── app.module.ts         # Root application module
└── main.ts              # Application bootstrap
```

## Installation

```bash
# Clone the template
git clone <repository-url>
cd varia-wht-template

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm run start:dev
```

## Documentation

### API Documentation

- Swagger UI: http://localhost:3000/api/docs
- OpenAPI JSON: http://localhost:3000/api/docs-json

### Code Documentation

```bash
# Generate and serve documentation
npm run doc

# Build documentation only
npm run doc:build

# Serve existing documentation
npm run doc:serve
```

Documentation will be available at: http://localhost:3001

## Available Scripts

```bash
# Development
npm run start:dev        # Start with hot reload
npm run start:debug      # Start with debugging

# Production
npm run build           # Build the application
npm run start:prod      # Start production server

# Testing
npm run test           # Run unit tests
npm run test:watch     # Run tests in watch mode
npm run test:cov       # Run tests with coverage
npm run test:e2e       # Run end-to-end tests

# Code Quality
npm run lint           # Lint and fix code
npm run format         # Format code with Prettier

# Documentation
npm run doc            # Generate and serve docs
npm run doc:build      # Build documentation
npm run doc:serve      # Serve documentation
```

## Configuration

The application uses environment variables for configuration. Key variables include:

```env
# Server
NODE_ENV=development
PORT=3000

# API
API_PREFIX=api
API_VERSION=v1

# WebSocket
WS_PORT=3000

# Security
CORS_ORIGIN=localhost
JWT_SECRET=your-secret-key

# Logging
LOG_LEVELS=log,error,warn,debug
```

See .env.example for complete configuration options.

## Architecture Patterns

### 1. Modular Design

- Feature-based modules with clear boundaries
- Global common module for shared services
- Configuration module for centralized settings

### 2. SOLID Principles

- Single Responsibility: Each class has one reason to change
- Open/Closed: Open for extension, closed for modification
- Liskov Substitution: Subtypes must be substitutable for base types
- Interface Segregation: Many client-specific interfaces
- Dependency Inversion: Depend on abstractions, not concretions

### 3. DRY & KISS

- Reusable DTOs and interfaces
- Common utilities and constants
- Simple, readable code structure

### 4. Exception Handling

- Global exception filter for consistent error responses
- Structured error logging
- Environment-specific error details

### 5. Logging

- Centralized logging service
- Request/response interceptor
- Configurable log levels
- Context-aware logging

## API Endpoints

### Health Check

- GET /api/v1/health - Application health status
- GET /api/v1/health/ping - Simple ping endpoint
- GET /api/v1/health/version - Application version

### WebSocket Events

- Connection/disconnection handling
- Subscription management
- Real-time event broadcasting

## Testing

The template includes comprehensive testing setup:

```bash
# Unit tests
npm run test

# Watch mode for development
npm run test:watch

# Coverage report
npm run test:cov

# End-to-end tests
npm run test:e2e
```

## Deployment

### Docker Support (Future Enhancement)

- Dockerfile for containerization
- Docker Compose for local development
- Multi-stage builds for optimization

### Kubernetes Support (Future Enhancement)

- Helm charts for deployment
- ConfigMaps and Secrets management
- Health check probes

## Monitoring & Observability

### Health Checks

- Application health endpoints
- System status monitoring
- Version information

### Logging

- Structured JSON logging
- Request correlation IDs
- Error tracking and alerting

### Metrics (Future Enhancement)

- Prometheus metrics
- Custom business metrics
- Performance monitoring

## Security

### Best Practices Implemented

- CORS configuration
- Input validation
- Error message sanitization
- Security headers (planned)

### Future Enhancements

- JWT authentication
- Role-based access control
- Rate limiting
- Request sanitization

## Contributing

1. Follow NestJS coding standards
2. Maintain test coverage above 80%
3. Use conventional commit messages
4. Update documentation for new features
5. Follow SOLID principles

## License

This template is licensed under [UNLICENSED] - see the LICENSE file for details.

## Support

For questions and support:

- Check the documentation at http://localhost:3001
- Review the API docs at http://localhost:3000/api/docs
- Follow NestJS documentation: https://docs.nestjs.com

---

Built with love for Varia WHT Projects
