-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "MortgageScenario" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "user_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "purchase_price" REAL NOT NULL,
    "down_payment" REAL NOT NULL,
    "interest_rate" REAL NOT NULL,
    "amortization_years" INTEGER NOT NULL,
    "term_years" INTEGER NOT NULL,
    "extra_monthly_payment" REAL NOT NULL DEFAULT 0,
    "annual_lump_sum" REAL NOT NULL DEFAULT 0,
    "investment_initial" REAL NOT NULL DEFAULT 0,
    "investment_return" REAL NOT NULL DEFAULT 0,
    "appreciation_rate" REAL NOT NULL DEFAULT 0,
    "inflation_rate" REAL NOT NULL DEFAULT 0,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "MortgageScenario_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
