using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.Extensions.Caching.Memory;

namespace WebApi.Data;

public record Blob(string Id, string ContentType, byte[] Data);

internal class BlobTypeConfiguation : IEntityTypeConfiguration<Blob>
{
    public void Configure(EntityTypeBuilder<Blob> builder)
    {
        builder.Property(e => e.Id).HasMaxLength(50);
        builder.Property(e => e.ContentType).HasMaxLength(50);
    }
}

