---
layout: default
title: SAMtools
parent: 2. General Guides
nav_order: 5
---

# SAMtools

SAMtools is a set of utilities that can manipulate alignment formats.
It imports from and exports to the [SAM](2a1_file_formats.html#sam), [BAM](2a1_file_formats.html#bam) & [CRAM](2a1_file_formats.html#cram); does sorting, merging & indexing; and allows reads in any region to be retrieved swiftly. 

## Converting a `sam` alignment file to a sorted, indexed `bam` file using `samtools`

Sequence Alignment Map (SAM/`.sam`) is a text-based file format for sequence alignments.
It's binary equivalent is Binary Alignment Map (BAM/`.bam`), which stores the same data as a compressed binary file.
A binary file for a sequence alignment is preferable over a text file, as binary files are faster to work with.
A SAM alignment file (`example_alignment.sam`) can be converted to a BAM alignment using `samtools view`.

```
$ samtools view -@ n -b -o example_alignment.bam example_alignment.sam
```

In this command...

1. **`-@`** sets the number (*`n`*) of threads/CPUs to be used. This flag is optional and can be used with other `samtools` commands.
2. **`-b`** specifies that the output will be in BAM format (the input format is detected automatically; the old `-S` flag is no longer needed).
3. **`-o`** sets the name of the output file (`example_alignment.bam`).
4. **`example_alignment.sam`** is the name of the input file.

Now that the example alignment is in BAM format, we can sort it using `samtools sort`.
Sorting this alignment will allow us to create a index.

```
$ samtools sort -O bam -o sorted_example_alignment.bam example_alignment.bam
```

In this command...

1. **`-O`** specifies the output format (`bam`, `sam`, or `cram`).
2. **`-o`** sets the name of the output file (`sorted_example_alignment.bam`).
3. **`example_alignment.bam`** is the name of the input file.

This sorted BAM alignment file can now be indexed using `samtools index`.
Indexing speeds allows fast random access to this alignment, allowing the information in the alignment file to be processed faster.

```
$ samtools index sorted_example_alignment.bam
```

In this command...

1. **`sorted_example_alignment.bam`** is the name of the input file.

### Demonstration 1

In this video, `samtools` is used to convert `example_alignment.sam` into a BAM file, sort that BAM file, and index it.

[![asciicast](https://asciinema.org/a/U1Flwg3EljOfI1Sx77h8PvuNf.svg)](https://asciinema.org/a/U1Flwg3EljOfI1Sx77h8PvuNf?autoplay=1)

## Simulating short reads using `wgsim`

`wgsim` is a SAMtools program that can simulate short sequencing reads from a reference genome.
This is useful for creating FASTQ files to practice with.

```
$ wgsim example_nucleotide_sequence.fasta example_reads_1.fastq example_reads_2.fastq
```

In this command...

1. **`example_nucleotide_sequence.fasta`** is the reference genome input.
2. **`example_reads_1.fastq`** and **`example_reads_2.fastq`** are the names of the simulated read output files.

### Demonstration 2

In this video, `wgsim` is used to simulate reads from `example_nucleotide_sequence.fasta`.

[![asciicast](https://asciinema.org/a/m89gXtx4cKRnKpI6amWj3BEAH.svg)](https://asciinema.org/a/m89gXtx4cKRnKpI6amWj3BEAH?autoplay=1)

## Indexing a FASTA file using `samtools faidx`

SAMtools can be used to index a FASTA file as follows...

```bash
$ samtools faidx file.fasta
```

This creates `file.fasta.fai`, which lists the name and length of every sequence and allows fast access to any region (e.g. `samtools faidx file.fasta chr05:1000-2000`). It is required by IGV, `modkit`, `bedtools` and many other tools.

## See also

- [Alignment formats](2a1_file_formats.html#alignment-formats)
- The `samtools` manual: <https://www.htslib.org/doc/samtools.html>